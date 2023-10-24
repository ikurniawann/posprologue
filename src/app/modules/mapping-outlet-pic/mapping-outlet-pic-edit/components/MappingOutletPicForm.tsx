import { ChangeEvent, FC, useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import * as Yup from 'yup'
import { useFormik } from 'formik'
import { createMappingOutletPic, updateMappingOutletPic } from '../../core/_requests'
import { KTIcon, isNotEmpty } from '@/_metronic/helpers'
import { getEmployeeDropdown } from '@/app/core/employee/_requests'
import { initialFilter } from '@/app/modules/human-resources/employee/core/_models'
import { useListView } from '../../core/ListViewProvider'
import { MappingOutletPic } from '../../core/_models'


type Props = {
  isLoading?: boolean
  data?: MappingOutletPic
}
const forecastScheme = Yup.object().shape({
  // outlet_guid: Yup.string().required('Outlet tidak boleh kosong'),
})

const initialForecast = {
  employee_guid: '',
  employee_name: '',
  role: '',
  temp_outlet: {
    outlet_guid: '',
    outlet: '',
    area: '',
    region: '',
    city: '',
    address: ''
  },
  outlet_guid: [
    '',
  ],
  outlet_current: [
    {
      outlet_guid: '',
      outlet: '',
      area: '',
      region: '',
      city: '',
      address: ''
    },
  ],
  add_outlet_guid: [
    ''
  ],
  remove_outlet_guid: [
    ''
  ]
}

const optionsRole = [
  { value: 'Manager', label: 'Manager' },
  { value: 'Supervisor', label: 'Supervisor' },
]

const loadEmployee = async (inputValue: any) => {
  try {
    const requestBody = initialFilter;
    requestBody!.filter!.set_fullname = inputValue !== ''
    requestBody!.filter!.fullname = inputValue
    requestBody!.limit = 50;
    const data = await getEmployeeDropdown(requestBody);

    // Transform data to options format expected by react-select
    const options = data.response?.data?.map((item) => ({
      value: item.guid,
      label: item.fullname,
    }));

    return options;
  } catch (error) {
    console.error(error);
    return [];
  }
};

const MappingOutletPicForm: React.FC<Props> = ({ data }) => {
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const { itemIdForUpdate, itemId, setItemId } = useListView()

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet;
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50;
      const data = await getOutletDropdown(requestBody);
  
      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
        area: item.region?.area,
        region: item.region?.region_name,
        city: item.region?.city_name,
        address: item.region?.address,
      }));
  
      // const currents = values?.outlet_current?.map((item) => (
      //   item.outlet_guid
      // ));
      // // Find items that are in listA but not in listB
      // const itemsOnlyInA = options!.filter((item) => !currents.includes(item.value!));
  
      // // Find items that are in listB but not in listA
      // const itemsOnlyInB = currents.filter((item) => !options?.map((itemOption) => (
      //   itemOption.value
      // )).includes(item));
  
      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const handleRemoveItem = (index) => {
    const removeItem = values.outlet_current[index].outlet_guid;
    const updatedItems = [...values.outlet_current];
    updatedItems.splice(index, 1); // Remove the item at the specified index
    setValues({
      ...values,
      outlet_current: updatedItems,
      remove_outlet_guid: [...values.remove_outlet_guid, removeItem]
    });
  };

  const { values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: forecastScheme,
    initialValues: initialForecast,
    onSubmit: (values) => {

      values.outlet_guid = values?.outlet_current?.map((item) => (
        item.outlet_guid
      ));

      values.remove_outlet_guid = values.remove_outlet_guid.filter((item) =>
        item !==''
      )
      
      // const currentItems = [...values.add_outlet_guid];
      // const itemsAdd = values.outlet_guid;
      // const itemsRemove = currentItems.filter((item) => !values.outlet_guid.includes(item));
      // values.remove_outlet_guid = itemsRemove;
      // values.add_outlet_guid = itemsAdd;
      if (!itemId) {
        createMappingOutletPic(values)
          .then((data) => {
            setItemId!(undefined!)
            navigate('/user-management/mapping-outlet-pic/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateMappingOutletPic(itemId, values)
        .then((data) => {
          setItemId!(undefined!)
          navigate('/user-management/mapping-outlet-pic/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    setValues({
      ...values, outlet_current: []
    })
    
    if (data) {
      setValues({
        outlet_guid: data.outlet_data?.map((item) => (
          item.guid!
        ))!,
        outlet_current: data.outlet_data?.map((item) => (
          {
            outlet_guid: item.guid || '',
            outlet: item.name || '',
            area: item.region?.area || '',
            region: item.region?.region_name || '',
            city: item.region?.city_name || '',
            address: item.region?.address || ''
          }
        ))!,
        temp_outlet: {
          outlet_guid: '',
          outlet: '',
          area: '',
          region: '',
          city: '',
          address: ''
        },
        add_outlet_guid: [],
        remove_outlet_guid: [],
        employee_guid: data?.employee_guid || '',
        employee_name: data?.employee_data?.fullname || '',
        role: data?.role || '',
      })
    }
  }, [data])

  useEffect(() => {
    setIsReadOnly(itemIdForUpdate === 1)
  }, [])

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='d-flex flex-column scroll-y me-n7 pe-7'
          id='kt_modal_add_user_scroll'
          data-kt-scroll='true'
          data-kt-scroll-activate='{default: false, lg: true}'
          data-kt-scroll-max-height='auto'
          data-kt-scroll-dependencies='#kt_modal_add_user_header'
          data-kt-scroll-wrappers='#kt_modal_add_user_scroll'
          data-kt-scroll-offset='300px'
          style={{ minHeight: "60vh", maxHeight: "60vh" }}>
          <div className='row'>
            <div className='col-12'>
              <div className='card card-flush'>
                <div className='card-body pt-0 mt-7'>
                  <div className='row'>
                    <div className='col-3'>
                      <label className='form-label'>Select Employee</label>
                      <DropdownAsyncSelect
                        loadOptions={loadEmployee}
                        placeholder='-'
                        isDisabled={enabledQuery || isReadOnly}
                        isValid={!Boolean(errors?.employee_guid)}
                        errorMessage={errors?.employee_guid}
                        value={values?.employee_guid ? { label: values.employee_name, value: values.employee_guid } : null}
                        onChange={(e: any) => setValues({ ...values, employee_name: e.label, employee_guid: e.value })}
                      />
                    </div>
                    <div className='col-3'>
                      <label className='form-label'>Select Role</label>
                      <DropdownSelect
                        options={optionsRole}
                        placeholder='-'
                        isValid={!Boolean(errors?.role)}
                        errorMessage={errors?.role}
                        isDisabled={isReadOnly}
                        value={values.role ? { label: values.role, value: values.role } : null}
                        onChange={(e: any) => setValues({ ...values, role: e.label })}
                      />
                    </div>
                    <div className='col-3'>
                      <label className='form-label'>Select Outlet</label>
                      <DropdownAsyncSelect
                        loadOptions={loadOutlet}
                        placeholder='-'
                        isDisabled={enabledQuery || isReadOnly}
                        isValid={!Boolean(errors?.temp_outlet?.outlet_guid)}
                        errorMessage={errors?.temp_outlet?.outlet_guid}
                        value={values?.temp_outlet?.outlet_guid ? { label: values.temp_outlet?.outlet, value: values.temp_outlet?.outlet_guid } : null}
                        onChange={(e: any) =>
                          setValues(
                            {
                              ...values,
                              temp_outlet:
                              {
                                ...values.temp_outlet,
                                outlet: e.label,
                                outlet_guid: e.value,
                                area: e.area,
                                region: e.region,
                                city: e.city,
                                address: e.city
                              }
                            })
                        }
                      />
                    </div>
                    <div className='d-flex col-2 justify-content-center align-items-center'>
                      {!isReadOnly &&
                        <button className='btn btn-primary align-items-center' type='button' onClick={() => {
                          if(values.temp_outlet.outlet_guid === ''){
                            return;
                          }
                          setValues(
                            {
                              ...values,
                              outlet_current:
                                [...values.outlet_current,
                                values.temp_outlet
                                ],
                              add_outlet_guid: [...values.add_outlet_guid, values.temp_outlet.outlet_guid]  
                            }
                          )
                        }}>
                          Add
                        </button>}
                    </div>
                    <div className='col-12 mt-9'>
                      <div className='table-responsive'>
                        {/* begin::Table */}
                        <table className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer gs-0 gy-5'>
                          {/* begin::Table head */}
                          <thead>
                            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                              <th className='min-w-150px columnheader'>Outlet</th>
                              <th className='min-w-150px columnheader'>Area</th>
                              <th className='min-w-150px columnheader'>Region</th>
                              <th className='min-w-125px columnheader'>City</th>
                              <th className='min-w-150px columnheader'>Address</th>
                              <th className='min-w-40px columnheader'>Action</th>
                            </tr>
                          </thead>
                          {/* end::Table head */}
                          {/* begin::Table body */}
                          <tbody>
                            {
                              values.outlet_current.map((item, index) => (
                                <tr key={index}>
                                  <td>
                                    <label>
                                      {item.outlet}
                                    </label>
                                  </td>
                                  <td>
                                    <label>
                                      {item.area}
                                    </label>
                                  </td>
                                  <td>
                                    <label>
                                      {item.region}
                                    </label>
                                  </td>
                                  <td>
                                    <label>
                                      {item.city}
                                    </label>
                                  </td>
                                  <td>
                                    <label>
                                      {item.address}
                                    </label>
                                  </td>
                                  <td>
                                    <button
                                      type='button'
                                      data-repeater-delete=''
                                      onClick={() => handleRemoveItem(index)}
                                      className='btn btn-sm btn-light-danger'
                                    >
                                      <KTIcon iconName='cross' className='fs-1' />
                                      {/* Delete */}
                                    </button>
                                  </td>
                                </tr>
                              ))
                            }
                          </tbody>
                          {/* end::Table body */}
                        </table>
                        {/* end::Table */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {!isReadOnly && (
          <div className='d-flex justify-content-end'>
            <button
              type='reset'
              onClick={() => setItemId!(undefined!)}
              className='btn btn-light me-3'
              data-kt-users-modal-action='cancel'
            >
              Discard
            </button>
            <button type='submit' className='btn btn-primary'>Submit</button>
          </div>
        )}
      </div>
    </form>
  )
}

export { MappingOutletPicForm }
