import { KTIcon, isNotEmpty } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { getEmployeeDropdown } from '@/app/core/employee/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilter } from '@/app/modules/human-resources/employee/core/_models'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { useListView } from '../../core/ListViewProvider'
import { useQueryResponse } from '../../core/QueryResponseProvider'
import { MappingOutletPic } from '../../core/_models'
import { createMappingOutletPic, updateMappingOutletPic } from '../../core/_requests'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { forIn } from 'lodash'
import { Spinner } from 'react-bootstrap'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'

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
  temp_outlet: [
    {
      value: '',
      label: '',
      outlet_guid: '',
      outlet: '',
      area: '',
      region: '',
      city: '',
      address: '',
    },
  ],
  outlet_guid: [''],
  outlet_current: [
    {
      outlet_guid: '',
      outlet: '',
      area: '',
      region: '',
      city: '',
      address: '',
    },
  ],
  add_outlet_guid: [''],
  remove_outlet_guid: [''],
}

const optionsRole = [
  { value: 'Manager', label: 'Manager' },
  { value: 'Supervisor', label: 'Supervisor' },
]

const loadEmployee = async (inputValue: any, page: number) => {
  try {
    const requestBody = initialFilter
    requestBody!.filter!.set_fullname = inputValue !== ''
    requestBody!.filter!.fullname = inputValue
    requestBody!.limit = 10
    requestBody!.page = page
    const data = await getEmployeeDropdown(requestBody)

    // Transform data to options format expected by react-select
    const options =
      data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.fullname,
      })) || []

    return {
      options,
      hasMore: page < (data?.response?.total_page || 1),
      additional: {
        page: page + 1,
      },
    }
  } catch (error) {
    console.error(error)
    return {
      options: [],
      hasMore: false,
    }
  }
}

const loadOptionsEmployee: any = async (q, _, additional) => {
  const { page } = additional!
  const { options: responseOptions, hasMore } = await loadEmployee(q, page)

  return {
    options: responseOptions,
    hasMore,
    additional: {
      page: page + 1,
    },
  }
}

const MappingOutletPicForm: React.FC<Props> = ({ data }) => {
  const navigate = useNavigate()
  const { id } = useParams()
  const location = useLocation()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  let [selectedOutlets] = useState([
    {
      value: '',
      label: '',
      outlet_guid: '',
      outlet: '',
      area: '',
      region: '',
      city: '',
      address: '',
    },
  ])
  const { itemIdForUpdate, itemId, setItemId } = useListView()
  const { refetch } = useQueryResponse()
  const [isLoading, setLoading] = useState<boolean>(false)
  const [isLoadingSubmit, setLoadingSubmit] = useState<boolean>(false)

  const loadOutlet = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      let options =
        data.response?.data?.map((item) => ({
          value: item.guid || '',
          label: item.name || '',
          outlet_guid: item.guid || '',
          outlet: item?.name || '',
          area: item.region?.area || '',
          region: item.region?.region_name || '',
          city: item.region?.city_name || '',
          address: item.region?.address || '',
        })) || []

        options = options.filter(itemParent =>
          !Boolean(values.outlet_current.find(item =>
            itemParent.value === item.outlet_guid
          ))
        )

      if (page === 1 && options.length > 1 && !requestBody!.filter!.set_name) {
        options = [
          {
            value: 'all_outlets',
            label: 'All Outlets',
            outlet_guid: '',
            outlet: '',
            area: '',
            region: '',
            city: '',
            address: '',
          },
          ...options]
      }

      // const currents = values?.outlet_current?.map((item) => (
      //   item.outlet_guid
      // ));
      // // Find items that are in listA but not in listB
      // const itemsOnlyInA = options!.filter((item) => !currents.includes(item.value!));

      // // Find items that are in listB but not in listA
      // const itemsOnlyInB = currents.filter((item) => !options?.map((itemOption) => (
      //   itemOption.value
      // )).includes(item));

      return {
        options,
        hasMore: options.length > 9 && page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  // load all outlet
  const loadAllOutlet = async (page: number) => {
    setLoading(true)
    try {
      const requestBody = initialFilterOutlet
      requestBody!.limit = 10
      requestBody!.page = page ?? 1
      requestBody!.order = 'name'
      requestBody!.sort = 'ASC'
      const data = await getOutletDropdown(requestBody).finally(() => setLoading(false))

      // Transform data to options format expected by react-select
      let options =
        data.response?.data?.map((item) => ({
          value: item.guid || '',
          label: item.name || '',
          outlet_guid: item.guid || '',
          outlet: item?.name || '',
          area: item.region?.area || '',
          region: item.region?.region_name || '',
          city: item.region?.city_name || '',
          address: item.region?.address || '',
        })) || []


      selectedOutlets = options

      // jika current page kurang dari total page
      if (data?.response?.current_page! < data?.response?.total_page!) {

        setLoading(true)
        // generate array
        await Promise.all(
          [...Array(data?.response?.total_page ?? 0)].map(async (file, index) => {
            // looping array outlet page 2 dan seterusnya
            try {
              const data_new = await getOutletDropdown({ ...requestBody, page: index + 2 })
              let options =
                data_new.response?.data?.map((item) => ({
                  value: item.guid || '',
                  label: item.name || '',
                  outlet_guid: item.guid || '',
                  outlet: item?.name || '',
                  area: item.region?.area || '',
                  region: item.region?.region_name || '',
                  city: item.region?.city_name || '',
                  address: item.region?.address || '',
                })) || []
              selectedOutlets = [...selectedOutlets, ...options]
              return options
            } catch (error) {
              return []
            }
          })
        ).finally(() => setLoading(false))

      }

    } catch (error) {
      console.error(error)
    }
  }

  const loadOptionsOutlet: any = async (q, _, additional) => {
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadOutlet(q, page)

    const filteredList = responseOptions?.filter(itemParent =>
      !Boolean(values.outlet_current.find(item =>
        itemParent.value === item.outlet_guid
      ))
    )

    return {
      options: filteredList,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const handleRemoveItem = (index) => {
    const removeItem = values.outlet_current[index].outlet_guid
    const updatedItems = [...values.outlet_current]
    updatedItems.splice(index, 1) // Remove the item at the specified index
    setValues({
      ...values,
      outlet_current: updatedItems,
      remove_outlet_guid: [...values.remove_outlet_guid, removeItem],
    })
  }

  const { values, errors, handleSubmit, setValues, setFieldValue } = useFormik({
    validationSchema: forecastScheme,
    initialValues: initialForecast,
    onSubmit: (values) => {
      const unique_add_outlet_guids = Array.from(new Set(values?.add_outlet_guid?.map((item) => item)));
      const unique_remove_outlet_guids = Array.from(new Set(values?.remove_outlet_guid?.map((item) => item)));

      values.outlet_guid =  values?.outlet_current?.map((item) => item.outlet_guid)
      values.add_outlet_guid = unique_add_outlet_guids
      values.remove_outlet_guid = unique_remove_outlet_guids.filter((item) => item !== '' && (values.add_outlet_guid.length === 0 || values.add_outlet_guid.find((itemAdd) => itemAdd !== item)))

      setLoadingSubmit(true)

      if (!itemId) {
        createMappingOutletPic(values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              setItemId!(undefined!)
              refetch()
              return
            }
            toast.error(data?.response?.message_en)
            // navigate('/user-management/mapping-outlet-pic/list')
          })
          .catch((err) => console.error(err))
          .finally(() => setLoadingSubmit(false))
        return
      }

      updateMappingOutletPic(itemId, values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            setItemId!(undefined!)
            refetch()
            return
          }
          toast.error(data?.response?.message_en)
          // navigate('/user-management/mapping-outlet-pic/list')
        })
        .catch((err) => console.error(err))
        .finally(() => setLoadingSubmit(false))
    },
  })

  useEffect(() => {
    setValues({
      ...values,
      outlet_current: [],
      temp_outlet: [],
    })

    if (data) {
      setValues({
        outlet_guid: data.outlet_data?.map((item) => item.guid!)!,
        outlet_current: data.outlet_data?.map((item) => ({
          outlet_guid: item.guid || '',
          outlet: item.name || '',
          area: item.region?.area || '',
          region: item.region?.region_name || '',
          city: item.region?.city_name || '',
          address: item.region?.address || '',
        }))!,
        temp_outlet: [],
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
        <div
          className='d-flex flex-column scroll-y me-n7 pe-7'
          id='kt_modal_add_user_scroll'
          data-kt-scroll='true'
          data-kt-scroll-activate='{default: false, lg: true}'
          data-kt-scroll-max-height='auto'
          data-kt-scroll-dependencies='#kt_modal_add_user_header'
          data-kt-scroll-wrappers='#kt_modal_add_user_scroll'
          data-kt-scroll-offset='300px'
          style={{ minHeight: '60vh', maxHeight: '60vh' }}
        >
          <div className='row'>
            <div className='col-12'>
              <div className='card card-flush'>
                <div className='card-body pt-0 mt-7'>
                  <div className='row'>
                    <div className='col'>
                      <label className='form-label'>Select Employee</label>
                      <DropdownSelectAsyncPaginate
                        loadOptions={loadOptionsEmployee}
                        placeholder='-'
                        isDisabled={itemId !== null}
                        // isValid={!Boolean(errors?.employee_guid)}
                        // errorMessage={errors?.employee_guid}
                        value={
                          values?.employee_guid
                            ? { label: values.employee_name, value: values.employee_guid }
                            : null
                        }
                        onChange={(e: any) =>
                          setValues({ ...values, employee_name: e.label, employee_guid: e.value })
                        }
                      />
                      {Boolean(errors?.employee_guid) && (
                        <span className='text-danger mt-2'>{errors?.employee_guid}</span>
                      )}
                    </div>
                    <div className='col'>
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
                    {<div className='col'>
                      <label className='form-label'>Select Outlet</label>
                      <DropdownSelectAsyncPaginate
                        loadOptions={loadOptionsOutlet}
                        placeholder='-'
                        isMulti
                        isDisabled={enabledQuery || isReadOnly}
                        value={values?.temp_outlet}
                        cacheUniqs={[values?.outlet_current]}
                        onChange={(e: any) => {
                          // const all_outlet = e.find((item) => 'all_outlets' === item.value)
                          setFieldValue('temp_outlet', e)
                        }}
                      />
                    </div>}
                    <div className='d-flex col-auto justify-content-center align-items-end'>
                      {!isReadOnly && (
                        <button
                          className='btn btn-primary align-items-center'
                          type='button'
                          disabled={isLoading}
                          onClick={async () => {
                            if (values.temp_outlet.length === 0) {
                              return
                            }
                            const is_all_outlet = Boolean(values.temp_outlet.find((item) => 'all_outlets' === item.value))

                            if (is_all_outlet) {

                              await loadAllOutlet(1)
                              // all_outlets = all_outlets.filter((item) => Boolean(item?.value))

                              setValues({
                                ...values,
                                outlet_current: selectedOutlets,
                                add_outlet_guid: [
                                  ...values.add_outlet_guid,
                                  ...selectedOutlets.map((item) => item.value!),
                                ],
                                temp_outlet: []
                              })

                              return
                            }

                            setValues({
                              ...values,
                              outlet_current: [...values.outlet_current, ...values.temp_outlet],
                              add_outlet_guid: [
                                ...values.add_outlet_guid,
                                ...values.temp_outlet.map((item) => item.value!),
                              ],
                              temp_outlet: []
                            })
                          }}
                        >
                          {isLoading ? (
                            <Spinner animation='border' color='white' size='sm' />
                          ) : 'Add'}
                        </button>
                      )}
                    </div>
                    <div className='d-flex col-auto justify-content-center align-items-end'>
                      {!isReadOnly && (values.outlet_current.length > 1) && (
                        <button
                          className='btn btn-secondary align-items-center'
                          type='button'
                          onClick={async () => {
                            setFieldValue('remove_outlet_guid', values?.outlet_current?.map((item) => item.outlet_guid))
                            setFieldValue('outlet_current', [])
                          }}
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <div className='col-12 mt-9'>
                      <div className='table-responsive'>
                        {/* begin::Table */}
                        <table className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer gs-0 gy-5'>
                          {/* begin::Table head */}
                          <thead>
                            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                              <th className='min-w-50px columnheader'>No</th>
                              <th className='min-w-150px columnheader'>Outlet</th>
                              <th className='min-w-150px columnheader'>Area</th>
                              <th className='min-w-150px columnheader'>Region</th>
                              <th className='min-w-125px columnheader'>City</th>
                              <th className='min-w-150px columnheader'>Address</th>
                              {!isReadOnly && <th className='min-w-40px columnheader'>Action</th>}
                            </tr>
                          </thead>
                          {/* end::Table head */}
                          {/* begin::Table body */}
                          <tbody>
                            {values.outlet_current.map((item, index) => (
                              <tr key={index}>
                                <td>
                                  <label>{index + 1}</label>
                                </td>
                                <td>
                                  <label>{item.outlet}</label>
                                </td>
                                <td>
                                  <label>{item.area}</label>
                                </td>
                                <td>
                                  <label>{item.region}</label>
                                </td>
                                <td>
                                  <label>{item.city}</label>
                                </td>
                                <td>
                                  <label>{item.address}</label>
                                </td>
                                {!isReadOnly && (
                                  <td>
                                    <button
                                      type='button'
                                      data-repeater-delete=''
                                      onClick={() => handleRemoveItem(index)}
                                      className='btn btn-sm btn-bg-light'
                                    >
                                      <KTIcon iconName='trash' className='fs-3 text-danger' />
                                      {/* Delete */}
                                    </button>
                                  </td>
                                )}
                              </tr>
                            ))}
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
              Cancel
            </button>
            <button disabled={!values.employee_guid || !values.role || isLoading || isLoadingSubmit} type='submit' className='btn btn-primary'>
              {isLoadingSubmit ? (
                <Spinner animation='border' color='white' size='sm' />
              ) : 'Save'}
            </button>
          </div>
        )}
      </div>
    </form>
  )
}

export { MappingOutletPicForm }
