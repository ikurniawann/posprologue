import { RESP } from '@/_metronic/helpers/network/network-consts'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { useSwal } from '@/app/core/SwalProvider'
import { removeDots } from '@/app/utils'
import { FieldArray, FormikProvider, useFormik } from 'formik'
import { uniqueId } from 'lodash'
import moment from 'moment'
import { useEffect, useMemo, useRef, useState } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { Link, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { useAuth } from '../../auth'
import { DetailResponseProvider, useDetailResponse } from '../core/DetailResponseProvider'
import { RawMaterialFormProvider, useRawMaterialForm } from '../core/RawMaterialFormProvider'
import { approveStoreRequest, rejectStoreRequest } from '../core/_requests'
import { DropdownOutlet } from './components/DropdownOutlet'
import { DropdownPic } from './components/DropdownPic'
import { RowDetails } from './components/RowDetails'
import { updateStoreRequest } from '../../store-request/core/_requests'

const storeRequestApprovalInitialValues = {
  outlet: null,
  pic_request: null,
  request_date: moment().format('MM/DD/yyyy'),
  remarks: '',
  details: [
    {
      id: uniqueId(),
      raw_material: undefined,
      category: '',
      quantity: '0',
      unit: undefined,
      type: '',
    },
  ],
}

const storeRequestApprovalSchemes = Yup.object().shape({
  outlet: Yup.object()
    .shape({value: Yup.string(), label: Yup.string()})
    .required('Outlet tidak boleh kosong'),
  pic_request: Yup.object()
    .shape({value: Yup.string(), label: Yup.string()})
    .required('PIC tidak boleh kosong'),
  request_date: Yup.string().required('Tanggal permintaan tidak boleh kosong'),
  remarks: Yup.string().nullable().default(''),
  details: Yup.array()
    .of(
      Yup.object().shape({
        id: Yup.string().nullable(),
        raw_material: Yup.object()
          .shape({
            value: Yup.string().required(),
            label: Yup.string().required(),
            large_unit_id: Yup.string().notRequired(),
            large_unit_name: Yup.string().notRequired(),
            small_unit_id: Yup.string().notRequired(),
            small_unit_name: Yup.string().notRequired(),
            unit_type: Yup.string().notRequired(),
            conversion: Yup.string().required(),
          })
          .required('Raw Material tidak boleh kosong'),
        category: Yup.string().notRequired(),
        quantity: Yup.number().required('Quantity tidak boleh kosong'),
        unit: Yup.object().shape({value: Yup.string(), label: Yup.string()}).required(),
        type: Yup.string().notRequired(),
      })
    )
    .required(),
})

const StoreRequestApprovalAdd = () => {
  const [isReadOnly, setIsReadOnly] = useState<boolean>(true)
  const [isApproved, setIsApproved] = useState<boolean>(false)

  const {id} = useParams()
  const {data} = useDetailResponse()
  const {toDelete} = useRawMaterialForm()
  const {currentUser} = useAuth()
  const {swal} = useSwal()

  const navigate = useNavigate()
  const requestDateRef = useRef<any>()
  const statusRef = useRef<string>('draft')

  const onlyView = useMemo(() => {
    return data?.status?.toLowerCase() === 'approved' || data?.status?.toLowerCase() === 'rejected'
  }, [data])

  const formik = useFormik({
    validationSchema: storeRequestApprovalSchemes,
    initialValues: storeRequestApprovalInitialValues,
    validateOnMount: true,
    validateOnChange: true,
    onSubmit: async (values: any) => {
      try {

      const body = {
        guid: id,
        outlet_id: values?.outlet?.value,
        pic_request_id: values?.pic_request?.value,
        request_date: moment(values?.request_date).local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
        transfer_date: null,
        received_date: null,
        subtotal: sumQuantity.toString(),
        remarks: values?.remarks,
        status_store_request: statusRef.current === 'approved' ? 'Approved' : 'Rejected',
      }

        if (id) {
          // filter details, create or update
          const toCreate: any[] = [],
            toUpdate: any[] = []
          values?.details?.forEach((x) => {
            if (x.id?.startsWith('detail-po-')) {
              toCreate.push({
                raw_material_id: x.raw_material?.value,
                unit_large_id: x.raw_material?.unit_large_id,
                unit_large_name: x.raw_material?.unit_large_name,
                unit_type: 'large',
                conversion: x.raw_material?.conversion,
                quantity: parseInt(removeDots(x.quantity?.toString())),
                price: parseInt(removeDots(x.price?.toString())),
                tax: parseInt(removeDots(x.tax?.toString())),
              })
              return
            }

            toUpdate.push({
              po_detail_guid: x.id,
              raw_material_id: x.raw_material?.value,
              unit_large_id: x.raw_material?.unit_large_id,
              unit_large_name: x.raw_material?.unit_large_name,
              unit_type: 'large',
              conversion: x.raw_material?.conversion,
              quantity: parseInt(removeDots(x.quantity?.toString())),
              price: parseInt(removeDots(x.price?.toString())),
              tax: parseInt(removeDots(x.tax?.toString())),
              outstanding_quantity: x.outstanding_quantity,
            })
          })

          if (toCreate?.length) {
            const toCreateBody = {
              purchase_order_id: id,
              details: toCreate,
            }

            // await createStoreRequestApprovalDetail(toCreateBody)
          }

          if (toDelete?.length || toUpdate?.length) {
            const toUpdateDeleteBody = {
              update: toUpdate,
              delete: toDelete,
            }

            // await updateDeleteStoreRequestApprovalDetail(toUpdateDeleteBody)
          }

          // create new details

          const res = await updateStoreRequest(body)
          if (res?.response?.code === RESP.SUCCESS) {
            if (statusRef.current === 'waiting for approval') {
              // const createApprovalLogBody = {
              //   outlet_id: body.outlet_id,
              //   workflow_id: WORKFLOW.APPROVAL,
              //   request_value_id: id,
              //   request_value_data: res?.response?.data,
              //   reference_document: res?.response?.data?.po_number,
              //   remarks: body.remarks,
              //   status: 'waiting for approval',
              // }

              // await createApprovalLog(createApprovalLogBody)
            }
            navigate('/raw-material/store-request/request/list')
          }
          return
        }

        // const res = await createStoreRequestApproval(body)
        // if (res?.response?.code === RESP.SUCCESS) {
        //   if (statusRef.current === 'waiting for approval') {
        //     console.log(statusRef.current)
        //     const createApprovalLogBody = {
        //       outlet_id: body.outlet_id,
        //       workflow_id: WORKFLOW.APPROVAL,
        //       request_value_id: res?.response?.data?.guid,
        //       request_value_data: res?.response?.data,
        //       reference_document: res?.response?.data?.po_number,
        //       remarks: body.remarks,
        //       status: 'waiting for approval',
        //     }

        //     // await createApprovalLog(createApprovalLogBody)
        //   }
        //   navigate('/raw-material/store-request/request/list')
        // }
      } catch (error) {
        console.error(error)
      }
    },
  })
  const {
    values,
    handleChange,
    errors,
    setFieldValue,
    isValid,
    handleSubmit,
    touched,
    setValues,
    handleBlur,
  } = formik

  const hasOutlet = useMemo(
    () =>
      Boolean(
        currentUser?.detail_data?.outlet?.outlet_id && currentUser?.detail_data?.outlet?.outlet_name
      ),
    [currentUser]
  )

  useEffect(() => {
    if (!isReadOnly && hasOutlet) {
      const outlet = currentUser?.detail_data?.outlet
      setFieldValue('outlet', {label: outlet?.outlet_name, value: outlet?.outlet_id})
      // setOutletReadOnly(true)
    }
  }, [hasOutlet, isReadOnly])

  // useEffect(() => {
  //   if (window?.location?.pathname?.includes('/detail')) {
  //     setIsReadOnly(true)
  //   }
  // }, [window?.location])

  const sumQuantity = useMemo(() => {
    let quantity = 0
    values?.details?.forEach((x) => {
      quantity += parseInt(removeDots(x?.quantity?.toString()) || '0')
    })

    return quantity
  }, [values?.details])

  useEffect(() => {
    if (data) {
      let outputRequestDateString = ''
      if (data.request_value_data?.request_date) {
        const momentEnd = moment(data.request_value_data?.request_date)
        const inputEndDate = new Date(momentEnd.toLocaleString())
        requestDateRef.current.setStartDate(inputEndDate)
        outputRequestDateString = momentEnd.format('yyyy-MM-DD[T]HH:mm:ss[Z]')
      }
      if (
        data?.status === 'waiting for approval' &&
        !window?.location?.pathname?.includes('/detail')
      ) {
        // navigate(`/raw-material/purchase-order/detail/${id}`, {replace: true})
        window.location.href = `/raw-material/store-request/approval/detail/${id}`
        return
      }
      const detailData: any = {
        outlet: {
          label: data?.request_value_data?.outlet_name,
          value: data?.request_value_data?.outlet_id,
        },
        pic_request: {label: data?.request_value_data?.pic_request_name, value: data?.request_value_data?.pic_request_id},
        request_date: outputRequestDateString || moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
        remarks: data?.remarks,
        details: data?.request_value_data?.detail?.map((x) => ({
          id: x.store_request_detail_guid,
          raw_material: {
            label: x.raw_material_name,
            value: x.raw_material_id,
            large_unit_id: x.unit_type === 'large' ? x.unit_id : '',
            large_unit_name: x.unit_type === 'large' ? x.unit_name : '',
            small_unit_id: x.unit_type === 'small' ? x.unit_id : '',
            small_unit_name: x.unit_type === 'small' ? x.unit_name : '',
            conversion: Math.round(x.conversion || 0),
            type: x.unit_type,
          },
          category: '',
          quantity: Math.round(x.request || 0),
          unit: {
            label: x.unit_name,
            value: x.unit_id,
            other: x.unit_type,
          },
        })),
      }

      if (data?.status === 'approved') {
        setIsReadOnly(true)
        setIsApproved(true)
      }

      setValues(detailData)
    } else {
      if (
        currentUser?.detail_data?.outlet?.outlet_id &&
        currentUser?.detail_data?.outlet?.outlet_name
      ) {
        const selected = {
          label: currentUser?.detail_data?.outlet?.outlet_name,
          value: currentUser?.detail_data?.outlet?.outlet_id,
        }
        setFieldValue('outlet_request', selected)
        setFieldValue('pic', {
          label: currentUser?.detail_data?.fullname,
          value: currentUser?.detail_data?.guid,
        })
      }
    }
  }, [data])

  const handleProcessOrder = () => {
    const copyValues: any = Object.assign({}, values)
    const body = {
      outlet_id: copyValues?.outlet?.value,
      outlet_name: copyValues?.outlet?.label,
      supplier_id: copyValues?.supplier?.value,
      supplier_name: copyValues?.supplier?.label,
      pic_id: copyValues?.pic?.value,
      pic_name: copyValues?.pic?.label,
      po_date: moment(copyValues?.po_date).local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      due_date_receive: moment(copyValues?.due_date_receive)
        .local()
        .format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
      down_payment: copyValues?.down_payment?.toString(),
      remarks: copyValues?.remarks,
      status: 'in process',
    }

    // updateStoreRequest(id || '', body)
    //   .then((d) => {
    //     if (d?.response?.code === RESP.SUCCESS) {
    //       navigate('/raw-material/store-request/approval/list')
    //     }
    //   })
    //   .catch((err) => console.error(err))
  }

  const confirmApprove = () => {
    swal
      ?.fire({
        html: 'Apakah anda yakin ingin approve order ini?',
        icon: 'warning',
        buttonsStyling: false,
        confirmButtonText: 'Ya',
        cancelButtonText: 'Tidak, batal',
        showCancelButton: true,
        customClass: {
          confirmButton: 'btn fw-bold btn-primary',
          cancelButton: 'btn fw-bold btn-active-light-primary',
        },
      })
      .then(async (value) => {
        if (value.isConfirmed) {

          const res = await approveStoreRequest(id || '')
          if (res?.response?.code === RESP.SUCCESS) {
            const body = {
              guid: data?.request_value_data?.guid,
              outlet_id: data?.outlet?.id,
              pic_request_id: data?.request_value_data?.pic_request_id,
              request_date: moment(data?.request_value_data?.request_date).local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
              transfer_date: null,
              received_date: null,
              subtotal: sumQuantity.toString(),  
              remarks: data?.remarks,
              status_store_request: 'Approved'
            }
            
            await updateStoreRequest(body)
            navigate('/raw-material/store-request/approval/list')
            return
          }

          swal.fire({
            title: res?.response?.message_id,
            icon: 'error',
            buttonsStyling: false,
            confirmButtonText: 'Ok, mengerti!',
            customClass: {
              confirmButton: 'btn fw-bold btn-primary',
            },
          })
        }
      })
  }

  const confirmReject = () => {
    swal
      ?.fire({
        html: 'Apakah anda yakin ingin reject order ini?',
        icon: 'warning',
        buttonsStyling: false,
        confirmButtonText: 'Ya',
        cancelButtonText: 'Tidak, batal',
        showCancelButton: true,
        customClass: {
          confirmButton: 'btn fw-bold btn-primary',
          cancelButton: 'btn fw-bold btn-active-light-primary',
        },
      })
      .then(async (value) => {
        if (value.isConfirmed) {
          const res = await rejectStoreRequest(id || '')
          if (res?.response?.code === RESP.SUCCESS) {
            // swal.fire({
            //   title: 'Data berhasil di-approve',
            //   icon: 'success',
            //   buttonsStyling: false,
            //   confirmButtonText: 'Ok, mengerti!',
            //   customClass: {
            //     confirmButton: 'btn fw-bold btn-primary',
            //   },
            // })
            // const body = {
            //   guid: id,
            //   outlet_id: values?.outlet?.value,
            //   pic_request_id: values?.pic_request?.value,
            //   request_date: moment(values?.request_date).local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
            //   transfer_date: null,
            //   received_date: null,
            //   subtotal: sumQuantity.toString(),
            //   remarks: values?.remarks,
            //   status_store_request: statusRef.current === 'approved' ? 'Approved' : 'Rejected',
            // }
            // await updateStoreRequest(body)
            // navigate('/raw-material/purchase-order/approval/list')
            // return
          }

          swal.fire({
            title: res?.response?.message_id,
            icon: 'error',
            buttonsStyling: false,
            confirmButtonText: 'Ok, mengerti!',
            customClass: {
              confirmButton: 'btn fw-bold btn-primary',
            },
          })
        }
      })
  }

  return (
    <>
      <FormikProvider value={formik}>
        <div className='card card-flush'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-md-4'>
                <DropdownOutlet
                  label='Outlet Request'
                  currentValue={values.outlet || null}
                  onValueChange={(newValue) => {
                    setFieldValue('outlet', newValue)
                    setFieldValue('pic', null)
                  }}
                  onBlur={handleBlur('outlet')}
                  errorMessage={touched?.outlet ? errors?.outlet?.toString() : ''}
                  isValid={!Boolean(errors.outlet)}
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-md-4'>
                <DropdownPic
                  label='PIC'
                  currentValue={values.pic_request || null}
                  onValueChange={(newValue) => {
                    setFieldValue('pic_request', newValue)
                  }}
                  onBlur={handleBlur('pic_request')}
                  errorMessage={touched?.pic_request ? errors?.pic_request?.toString() : ''}
                  isValid={Boolean(values.pic_request)}
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-md-4'>
                <label className='form-label'>Request Date</label>
                <SingleDatePicker
                  pickerRef={requestDateRef}
                  startDate={moment().format('MM/DD/yyyy')}
                  onCallback={(request_date) => {
                    const outputDateString = moment(request_date).format('yyyy-MM-DD[T]HH:mm:ss[Z]')
                    if (!isReadOnly) setFieldValue('request_date', outputDateString)
                  }}
                  disabled={isReadOnly}
                  placeholder='Select request date'
                />
                {!Boolean(values.request_date) && touched?.request_date && (
                  <span className='text-danger mt-2'>{errors?.request_date?.toString()}</span>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className='card card-flush mt-5'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Detail</h2>
            </div>
          </div>
          <FieldArray
            name='details'
            render={(arrayHelpers) => (
              <div className='card-body pt-0'>
                <div className='table-responsive'>
                  <table
                    id='kt_table_users'
                    className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                  >
                    <thead>
                      <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                        <th>No</th>
                        <th>Raw Material</th>
                        <th>Category</th>
                        <th>Request</th>
                        {!isReadOnly && <th></th>}
                      </tr>
                    </thead>
                    <tbody className='text-dark mb-1 fs-6'>
                      <>
                        <RowDetails isReadOnly={isReadOnly} arrayHelpers={arrayHelpers} />
                      </>
                    </tbody>
                  </table>
                </div>
                {!isReadOnly && (
                  <button
                    className='btn btn-primary mt-3'
                    type='button'
                    onClick={() => {
                      arrayHelpers.push({
                        id: uniqueId('detail-po-'),
                        raw_material: null,
                        qty: 0,
                        price: 0,
                        tax: 0,
                        subtotal: 0,
                      })
                    }}
                  >
                    Add Raw Material
                  </button>
                )}

                <div className='row mt-10'>
                  <div className='col-6'>
                    <label>Description</label>
                    <textarea
                      className='form-control'
                      value={values.remarks}
                      onChange={handleChange('remarks')}
                      disabled={isReadOnly}
                    />
                  </div>
                  <div className='col-1'></div>
                  <div className='col-5'>
                    <div className='border-dashed border-gray-300 card-rounded p-9 bg-lighten h-100 d-flex flex-column justify-content-center w-100'>
                      <IntlProvider locale='id'>
                        <div className='d-flex flex-row justify-content-between mb-3'>
                          <span className='fw-semibold pe-10 text-gray-600 fs-7'>Total Items</span>
                          <span className='fw-bold fs-6 text-gray-800'>
                            <FormattedNumber value={values?.details?.length || 0} />
                          </span>
                        </div>
                        {/* <div className='d-flex flex-row justify-content-between mb-3'>
                        <span className='fw-semibold pe-10 text-gray-600 fs-7'>Subtotal</span>
                        <span className='fw-bold fs-6 text-gray-800'>
                          Rp. <FormattedNumber value={sumSubtotal} />
                        </span>
                      </div>
                      <div className='d-flex flex-row justify-content-between mb-3'>
                        <span className='fw-semibold pe-10 text-gray-600 fs-7'>Total Tax</span>
                        <span className='fw-bold fs-6 text-gray-800'>
                          Rp. <FormattedNumber value={sumTax} />
                        </span>
                      </div> */}
                        <div className='d-flex flex-row justify-content-between'>
                          <span className='text-muted fs-3 fw-bold'>Total Quantity</span>
                          <span className='fs-3 fw-bold'>
                            <FormattedNumber value={sumQuantity} />
                          </span>
                        </div>
                      </IntlProvider>
                    </div>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
        <div className='d-flex justify-content-end gap-3 mt-5'>
          <Link to='/raw-material/store-request/approval/list'>
            <a href='#' className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </a>
          </Link>
          {!onlyView && (
            <>
              <button className='btn btn-danger' type='button' onClick={confirmReject}>
                Reject
              </button>
              <button className='btn btn-primary' type='button' onClick={confirmApprove}>
                Approve
              </button>
            </>
          )}
        </div>
      </FormikProvider>
    </>
  )
}

const StoreRequestApprovalAddWrapper = () => {
  return (
    <>
      <DetailResponseProvider>
        <RawMaterialFormProvider>
          <StoreRequestApprovalAdd />
        </RawMaterialFormProvider>
      </DetailResponseProvider>
    </>
  )
}

export { StoreRequestApprovalAddWrapper }

