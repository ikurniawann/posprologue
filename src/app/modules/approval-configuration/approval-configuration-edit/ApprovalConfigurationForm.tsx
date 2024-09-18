import {KTIcon, isNotEmpty} from '@/_metronic/helpers'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {getEmployeeDropdown} from '@/app/core/employee/_requests'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {initialFilter} from '@/app/modules/human-resources/employee/core/_models'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {useFormik} from 'formik'
import {useEffect, useState} from 'react'
import {useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {ApprovalConfiguration} from '../core/_models'
import {useListView} from '../core/ListViewProvider'
import {useQueryResponse} from '../core/QueryResponseProvider'
import {createApprovalConfigurationUser, deleteApprovalConfigurationUser} from '../core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {Spinner} from 'react-bootstrap'
import {toast} from 'react-toastify'
import {DropdownOutlet} from '@/app/modules/purchase-order/purchase-order-add/components/DropdownOutlet'

type Props = {
  isLoading?: boolean
  data?: ApprovalConfiguration
}
const forecastScheme = Yup.object().shape({
  // outlet_guid: Yup.string().required('Outlet tidak boleh kosong'),
})

const initialForecast = {
  activity_type: '',
  root_path_approved: '',
  root_path_rejected: '',
  is_sequential: false,
  outlet: null,
  approval_user: [
    {
      id: '',
      approval_order_number: 1,
      approval_user_id: '',
      full_name: '',
      outlet_name: '',
    },
  ],
}

const optionsTransactionType = [
  {value: 'Stock Opname Raw Material', label: 'Stock Opname Raw Material'},
  {value: 'Stock Opname Product', label: 'Stock Opname Product'},
  {value: 'Purchase Order', label: 'Purchase Order'},
]

const ApprovalConfigurationForm: React.FC<Props> = ({data}) => {
  const navigate = useNavigate()
  const {id} = useParams()
  const location = useLocation()
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [selectedApprovalLevel, setSelectedApprovalLevel] = useState<any>()
  const {itemIdForUpdate, itemId, setItemId} = useListView()
  const [isLoading, setLoading] = useState<boolean>(false)
  const {refetch} = useQueryResponse()

  const loadEmployee = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilter
      requestBody!.filter!.set_fullname = inputValue !== ''
      requestBody!.filter!.fullname = inputValue
      requestBody!.filter!.set_outlet_id = Boolean(values.outlet)
      requestBody!.filter!.outlet_id = (values.outlet as any)?.value || null
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getEmployeeDropdown(requestBody)
      // Transform data to options format expected by react-select
      const options =
        data?.response?.data?.map((item) => ({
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
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadEmployee(q, page)
    const filteredList = responseOptions.filter(
      (itemParent) =>
        !Boolean(values.approval_user.find((item) => itemParent.value === item.approval_user_id))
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
    const approval_user = values.approval_user[index]
    const updatedItems = {
      data: [approval_user.id],
    }

    deleteApprovalConfigurationUser(updatedItems)
      .then((data) => {
        if (data?.response?.code === RESP.SUCCESS) {
          const new_datas = values.approval_user
          new_datas.splice(index, 1)
          values.approval_user = new_datas
          refetch()
          return
        }
        toast.error(data?.response?.message_en)
      })
      .catch((err) => console.error(err))
  }

  const {values, handleSubmit, setValues, setFieldValue} = useFormik({
    validationSchema: forecastScheme,
    initialValues: initialForecast,
    onSubmit: (values) => {
      const filteredList = selectedApprovalLevel?.filter(
        (itemParent) =>
          !Boolean(data?.approval_users?.find((item) => itemParent.value === item.approval_user_id))
      )

      const new_users = {
        workflow_id: data?.id,
        data: filteredList.map((item, index) => ({
          approval_order_number: 1,
          approval_user_id: item?.value,
        })),
      }

      setLoading(true)
      createApprovalConfigurationUser(new_users)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            const new_approval_level = selectedApprovalLevel?.map((item, index) => ({
              id: '',
              approval_order_number: 1,
              approval_user_id: item.value,
              full_name: item.label,
            }))
            refetch()
            setSelectedApprovalLevel([])
            setValues({...values, approval_user: [...values.approval_user, ...new_approval_level]})
            return
          }
          toast.error(data?.response?.message_en)
        })
        .catch((err) => console.error(err))
        .finally(() => {
          setLoading(false)
        })
    },
  })

  useEffect(() => {
    // setValues({
    //   ...values,
    //   outlet_current: [],
    //   temp_outlet: [],
    // })

    if (data) {
      const approval_users = data?.approval_users
        ? data?.approval_users?.map((item, index) => ({
            id: item.id || '',
            approval_order_number: item.approval_order_number || 0,
            approval_user_id: item.approval_user_id?.id || '',
            full_name: item.approval_user_id?.full_name || '',
            outlet_name: item.approval_user_id?.outlet_name || '',
          }))
        : []
      const value = {
        activity_type: data?.activity_type || '',
        root_path_approved: data?.root_path_approved || '',
        root_path_rejected: data?.root_path_rejected || '',
        is_sequential: data?.is_sequential || false,
        approval_user: approval_users,
        outlet: null,
      }
      setValues(value)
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
          style={{minHeight: '60vh', maxHeight: '60vh'}}
        >
          <div className='row'>
            <div className='col-12'>
              <div className='card card-flush'>
                <div className='card-body pt-0 mt-7'>
                  <div className='row'>
                    <div className='col'>
                      <label className='required form-label'>Transaction Type</label>
                      <DropdownSelect
                        options={optionsTransactionType}
                        placeholder='Select Transaction Type'
                        isDisabled={itemId !== null}
                        value={
                          values.activity_type
                            ? {label: values.activity_type, value: values.activity_type}
                            : null
                        }
                        onChange={(e: any) => setValues({...values, activity_type: e.label})}
                      />
                      {/* {Boolean(errors?.employee_guid) && (
                        <span className='text-danger mt-2'>{errors?.employee_guid}</span>
                      )} */}
                    </div>
                    <div className='col'>
                      <label className='required form-label'>Outlet</label>
                      <DropdownOutlet
                        currentValue={values.outlet}
                        isDisabled={isReadOnly}
                        useBody={false}
                        onValueChange={(newValue) => {
                          setFieldValue('outlet', newValue)
                          // setFieldValue('approval_user', [])
                          setSelectedApprovalLevel([])
                        }}
                      />
                    </div>
                    {values.activity_type && (
                      <div className='col'>
                        <label className='form-label'>Select Approval User</label>
                        <DropdownSelectAsyncPaginate
                          loadOptions={loadOptionsEmployee}
                          placeholder='-'
                          isMulti
                          isDisabled={!Boolean(values.outlet)}
                          value={selectedApprovalLevel}
                          cacheUniqs={[values?.approval_user, values?.outlet]}
                          onChange={(e: any) => {
                            setSelectedApprovalLevel(e)
                          }}
                        />
                      </div>
                    )}
                    <div className='d-flex col-auto justify-content-center align-items-end'>
                      {!isReadOnly && (
                        <button
                          className='btn btn-primary align-items-center'
                          type='button'
                          disabled={isLoading}
                          onClick={() => {
                            if (selectedApprovalLevel?.length === 0) {
                              return
                            }

                            handleSubmit()
                            // console.log(values.temp_outlet)
                            // setValues({
                            //   ...values,
                            //   outlet_current: [...values.outlet_current, ...values.temp_outlet],
                            //   add_outlet_guid: [
                            //     ...values.add_outlet_guid,
                            //     ...values.temp_outlet.map((item) => item.value!),
                            //   ],
                            // })
                          }}
                        >
                          {isLoading ? (
                            <Spinner animation='border' color='white' size='sm' />
                          ) : (
                            'Add'
                          )}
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
                              <th className='min-w-20px columnheader'>No</th>
                              <th className='min-w-150px columnheader'>Outlet</th>
                              <th className='min-w-150px columnheader'>Name</th>
                              {!isReadOnly && <th className='min-w-40px columnheader'>Action</th>}
                            </tr>
                          </thead>
                          {/* end::Table head */}
                          {/* begin::Table body */}
                          <tbody>
                            {values.approval_user.map((item, index) => (
                              <tr key={index}>
                                <td>
                                  <label>{index + 1}</label>
                                </td>
                                <td>
                                  <label>{item.outlet_name}</label>
                                </td>
                                <td>
                                  <label>{item.full_name}</label>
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
        {/* {!isReadOnly && (
          <div className='d-flex justify-content-end'>
            <button
              type='reset'
              onClick={() => setItemId!(undefined!)}
              className='btn btn-light me-3'
              data-kt-users-modal-action='cancel'
            >
              Cancel
            </button>
            <button type='submit' className='btn btn-primary'>
              Save
            </button>
          </div>
        )} */}
      </div>
    </form>
  )
}

export {ApprovalConfigurationForm}
