import {RESP, WORKFLOW} from '@/_metronic/helpers/network/network-consts'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {removeDots} from '@/app/utils'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {uniqueId} from 'lodash'
import moment from 'moment'
import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {useAuth} from '../../auth'
import {DetailResponseProvider, useDetailResponse} from '../core/DetailResponseProvider'
import {RawMaterialFormProvider, useRawMaterialForm} from '../core/RawMaterialFormProvider'
import {
  createStoreRequest,
  createStoreRequestDetail,
  deleteStoreRequestDetail,
  updateStoreRequest,
  updateStoreRequestDetail,
} from '../core/_requests'
import {DropdownOutlet} from './components/DropdownOutlet'
import {DropdownPic} from './components/DropdownPic'
import {RowDetails} from './components/RowDetails'
import {createApprovalLog} from '../../purchase-order/core/_requests'
import {updateStoreRequestTransferDetail} from '../../store-request-transfer/core/_requests'
import {useDropzone} from 'react-dropzone'
import {mediaUpload} from '@/app/core/media/_requests'
import {CvSection} from './components/CvSection'
import {KTIcon} from '@/_metronic/helpers'

// TODO: cleaning code
// const statuses = {
//   draftStoreRequest: 'Draft Store Request',
//   waitingForApproval: 'Waiting for Approval'
// }

const storeRequestInitialValues = {
  outlet: null,
  pic_request: null,
  request_date: moment().format('MM/DD/yyyy'),
  remarks: '',
  upload_file_url: '',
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

const storeRequestSchemes = Yup.object().shape({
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

const StoreRequestAdd = () => {
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [isApproved, setIsApproved] = useState<boolean>(false)

  const {id} = useParams()
  const {data} = useDetailResponse()
  const {toDelete} = useRawMaterialForm()
  const {currentUser} = useAuth()

  const navigate = useNavigate()
  const requestDateRef = useRef<any>()
  const statusRef = useRef<string>('draft')

  const [files, setFiles] = useState([])

  const formik = useFormik({
    validationSchema: storeRequestSchemes,
    initialValues: storeRequestInitialValues,
    validateOnMount: true,
    validateOnChange: true,
    onSubmit: async (values: any) => {
      try {
        const body: any = {
          outlet_id: values?.outlet?.value,
          pic_request_id: values?.pic_request?.value,
          request_date: moment(values?.request_date).local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
          transfer_date: null,
          received_date: null,
          subtotal: 0,
          remarks: values?.remarks,
          upload_file_url: values?.upload_file_url,
          store_request_detail: values?.details?.map((x) => {
            let quantityConversion = parseInt(removeDots(x.quantity?.toString()))
            if (x?.unit?.other === 'large') {
              quantityConversion = quantityConversion * (x?.raw_material?.conversion || 0)
            }
            return {
              raw_material_id: x.raw_material?.value,
              unit_id: x.unit.value,
              unit_large_id: x.raw_material?.large_unit_id,
              unit_name: x.unit?.label ?? '',
              unit_type: x.unit?.other ?? '',
              conversion: x.raw_material?.conversion,
              request: parseInt(removeDots(x.quantity?.toString())),
              // subtotal_request: (x.raw_material?.price || 0) * quantityConversion,
              subtotal_request: 0,
              transfer: 0,
              subtotal_transfer: 0,
              receive: 0,
              subtotal_receive: 0,
            }
          }),
          status_store_request:
            statusRef.current === 'draft' ? 'Draft Store Request' : 'Waiting for Approval',
        }

        if (id) {
          // filter details, create or update
          const toCreate: any[] = [],
            toUpdate: any[] = []
          values?.details?.forEach((x) => {
            let quantityConversion = parseInt(removeDots(x.quantity?.toString()))
            if (x?.unit?.other === 'large') {
              quantityConversion = quantityConversion * (x?.raw_material?.conversion || 0)
            }
            if (x.id?.startsWith('detail-po-')) {
              toCreate.push({
                raw_material_id: x.raw_material?.value,
                unit_id: x.unit?.value,
                // unit_large_id: x.raw_material?.unit_large_id,
                unit_name: x.unit?.label,
                unit_type: x.unit?.other,
                conversion: x.raw_material?.conversion,
                request: parseInt(removeDots(x.quantity?.toString())),
                // subtotal_request:
                //   parseInt(removeDots(x?.raw_material?.price?.toString())) * quantityConversion,
                subtotal_request: 0,
                transfer: 0,
                subtotal_transfer: 0,
                receive: 0,
                subtotal_receive: 0,
              })
              return
            }

            toUpdate.push({
              guid: x.id,
              raw_material_id: x.raw_material?.value,
              unit_id: x.unit?.value,
              unit_name: x.unit?.label,
              unit_type: x.unit?.other,
              raw_material_unit: x.unit?.other,
              conversion: x.raw_material?.conversion,
              request: parseInt(removeDots(x.quantity?.toString())),
              // subtotal_request:
              //   parseInt(removeDots(x?.raw_material?.price?.toString())) * quantityConversion,
              subtotal_request: 0,
              transfer: 0,
              subtotal_transfer: 0,
              receive: 0,
              subtotal_receive: 0,
            })
          })

          if (toCreate?.length) {
            const toCreateBody = {
              store_request_guid: id,
              store_request_detail: toCreate,
            }

            await createStoreRequestDetail(toCreateBody)
          }

          if (toUpdate?.length) {
            const toUpdateBody = {
              store_request_guid: id,
              status_flag:
                statusRef.current === 'draft' ? 'Draft Store Request' : 'Waiting for Approval',
              store_request_detail: toUpdate,
            }

            await updateStoreRequestDetail(toUpdateBody)
          }

          if (toDelete?.length) {
            const toUpdateDeleteBody = {
              store_request_detail_guid: toDelete,
            }

            // await updateDeleteStoreRequestDetail(toUpdateDeleteBody)
            await deleteStoreRequestDetail(toUpdateDeleteBody)
          }

          // create new details

          delete body.store_request_detail

          const bodyUpdate = {
            guid: id,
            outlet_id: data?.outlet_id || '',
            pic_request_id: data?.pic_request_id || '',
            pic_transfer_id: null,
            pic_receive_id: null,
            request_date: values?.request_date,
            transfer_date: null,
            received_date: null,
            subtotal: 0,
            remarks: values?.remarks,
            upload_file_url: values?.upload_file_url,
            status_store_request:
              statusRef.current === 'draft' ? 'Draft Store Request' : 'Waiting for Approval',
          }

          // bodyUpdate.subtotal = values?.details?.reduce((sum: number, x: any) => {
          //   let quantityConversion = parseInt(removeDots(x.quantity?.toString()))
          //   if (x?.unit?.other === 'large') {
          //     quantityConversion = quantityConversion * (x?.raw_material?.conversion || 0)
          //   }

          //   sum += quantityConversion * (x?.raw_material?.price || 0)
          //   return sum
          // }, 0)

          // if (bodyUpdate) {
          //   console.log({bodyUpdate})
          //   return
          // }

          const res = await updateStoreRequest(bodyUpdate)
          if (res?.response?.code === RESP.SUCCESS) {
            if (statusRef.current === 'waiting for approval') {
              const createApprovalLogBody = {
                outlet_id: body.outlet_id,
                workflow_id: WORKFLOW.STORE_REQUEST,
                request_value_id: res?.response?.data?.guid,
                request_value_data: res?.response?.data,
                reference_document: res?.response?.data?.store_request_number,
                remarks: body.remarks,
                status: 'waiting for approval',
              }

              await createApprovalLog(createApprovalLogBody)
            }

            navigate('/raw-material/store-request/request/list')

            return
          }

          return
        }

        // body.subtotal = values?.details?.reduce((sum: number, x: any) => {
        //   let quantityConversion = parseInt(removeDots(x.quantity?.toString()))
        //   if (x?.unit?.other === 'large') {
        //     quantityConversion = quantityConversion * (x?.raw_material?.conversion || 0)
        //   }

        //   sum += quantityConversion * (x?.raw_material?.price || 0)
        //   return sum
        // }, 0)

        const res = await createStoreRequest(body)
        if (res?.response?.code === RESP.SUCCESS) {
          if (statusRef.current === 'waiting for approval') {
            const createApprovalLogBody = {
              outlet_id: body.outlet_id,
              workflow_id: WORKFLOW.STORE_REQUEST,
              request_value_id: res?.response?.data?.guid,
              request_value_data: res?.response?.data,
              reference_document: res?.response?.data?.store_request_number,
              remarks: body.remarks,
              status: 'waiting for approval',
            }

            await createApprovalLog(createApprovalLogBody)
          }
          navigate('/raw-material/store-request/request/list')
        }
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
    () => Boolean(currentUser?.detail_data?.outlet?.guid && currentUser?.detail_data?.outlet?.name),
    [currentUser]
  )

  useEffect(() => {
    if (!isReadOnly && hasOutlet) {
      const outlet = currentUser?.detail_data?.outlet
      setFieldValue('outlet', {label: outlet?.name, value: outlet?.guid})
      // setOutletReadOnly(true)
    }
  }, [hasOutlet, isReadOnly])

  useEffect(() => {
    if (window?.location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [window?.location])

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
      if (data.request_date) {
        const momentEnd = moment(data.request_date)
        const inputEndDate = new Date(momentEnd.toLocaleString())
        requestDateRef.current.setStartDate(inputEndDate)
        outputRequestDateString = momentEnd.format('yyyy-MM-DD[T]HH:mm:ss[Z]')
      }
      if (
        data?.status_store_request === 'waiting for approval' &&
        !window?.location?.pathname?.includes('/detail')
      ) {
        // navigate(`/raw-material/purchase-order/detail/${id}`, {replace: true})
        window.location.href = `/raw-material/store-request/approval/detail/${id}`
        return
      }
      const detailData: any = {
        outlet: {label: data?.outlet_name, value: data?.outlet_id},
        outlet_request: {label: data?.outlet_name, value: data?.outlet_id},
        pic: {label: data?.pic_request_name, value: data?.pic_request_id},
        pic_request: {label: data?.pic_request_name, value: data?.pic_request_id},
        request_date: outputRequestDateString || moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
        remarks: data?.remark,
        upload_file_url: data?.upload_file_url,
        details: data?.detail?.map((x) => ({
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
            price: x.unit_type === 'large' ? (x?.price || 0) / (x?.conversion || 0) : x?.price || 0,
            from_response: true,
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

      if (data?.status_store_request === 'approved') {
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
    //       navigate('/raw-material/purchase-order/list')
    //     }
    //   })
    //   .catch((err) => console.error(err))
  }

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length) {
      processFile(acceptedFiles)
    }
  }, [])

  const {getInputProps} = useDropzone({onDrop, multiple: false, disabled: isReadOnly})

  const processFile = async (acceptedFiles) => {
    const arrFiles: any = await Promise.all(
      acceptedFiles.map(async (file) => {
        try {
          const res = await mediaUpload(file)
          if (res?.message?.toLowerCase() === RESP.MSG_SUCCESS) {
            return res?.data?.url
          }

          return ''
        } catch (error) {
          return ''
        }
      })
    )
    setFiles(arrFiles)
    setFieldValue('upload_file_url', arrFiles?.[0])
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
                  label='Outlet'
                  currentValue={values.outlet || null}
                  onValueChange={(newValue) => {
                    setFieldValue('outlet', newValue)
                    setFieldValue('pic', null)
                  }}
                  onBlur={handleBlur('outlet')}
                  errorMessage={touched?.outlet ? errors?.outlet?.toString() : ''}
                  isValid={!Boolean(errors.outlet)}
                  isDisabled={
                    Boolean(
                      currentUser?.detail_data?.outlet?.guid &&
                        currentUser?.detail_data?.outlet?.name
                    ) || isReadOnly
                  }
                />
              </div>
              <div className='col-md-4'>
                <DropdownPic
                  key={JSON.stringify(values.outlet)}
                  label='PIC Request'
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
                        <th>Request</th>
                        {!isReadOnly && <th></th>}
                      </tr>
                    </thead>
                    <tbody className='text-dark mb-1 fs-6'>
                      <>
                        <RowDetails
                          isReadOnly={isReadOnly}
                          arrayHelpers={arrayHelpers}
                          outlet={values?.outlet}
                        />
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
                    <div className='row'>
                      <div className='col-12'>
                        <label>Description</label>
                        <textarea
                          className='form-control'
                          value={values.remarks}
                          onChange={handleChange('remarks')}
                          disabled={isReadOnly}
                        />
                      </div>
                      <div className='col-12 mt-3'>
                        <label className='form-label'>Attachment File</label>

                        <div className='pt-0'>
                          <div className='fv-row mb-2 position-relative'>
                            <input
                              {...getInputProps()}
                              className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                              style={{display: 'block'}}
                              disabled={isReadOnly}
                            />
                            <div className='dropzone' id='kt_ecommerce_add_product_media'>
                              {files?.length === 0 && !Boolean(values?.upload_file_url) && (
                                <div className='dz-message needsclick'>
                                  <i className='ki-duotone ki-file-up text-primary fs-3x'>
                                    <span className='path1' />
                                    <span className='path2' />
                                  </i>
                                  <div className='ms-4'>
                                    <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                                      Drop files here or click to upload.
                                    </h3>
                                    <span className='fs-7 fw-semibold text-gray-400'>
                                      Upload up to 1 file
                                    </span>
                                  </div>
                                </div>
                              )}
                              <div className='row'>
                                {Boolean(values?.upload_file_url) && files.length === 0 && (
                                  <CvSection cv_file_url={values?.upload_file_url} />
                                )}
                                {files.length > 0 &&
                                  files?.map((file: string, index: number) => {
                                    const isImage = !file?.endsWith('.pdf')
                                    return (
                                      <div className='col-3' key={`file-${index}`}>
                                        <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100'>
                                          <div className='ratio ratio-1x1 w-100 border rounded overflow-hidden'>
                                            {isImage ? (
                                              <img src={file} className='object-fit-cover' />
                                            ) : (
                                              <div className='d-flex flex-row justify-content-center align-items-center cv-content'>
                                                <i className='bi bi-file-earmark-pdf pb-0' />
                                              </div>
                                            )}
                                          </div>
                                          <button
                                            className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                            data-kt-image-input-action='change'
                                            data-bs-toggle='tooltip'
                                            title='Change avatar'
                                            onClick={() => {
                                              const copyFiles = [...files]
                                              setFiles(copyFiles.filter((_, i) => i !== index))

                                              if (data) {
                                                setFieldValue(
                                                  'upload_file_url',
                                                  data?.upload_file_url
                                                )
                                              }
                                            }}
                                          >
                                            <KTIcon iconName='abstract-11' />
                                          </button>
                                        </div>
                                      </div>
                                    )
                                  })}
                              </div>
                            </div>
                          </div>
                          <div className='text-muted fs-7'>
                            Only *.pdf, *.png, *.jpg and *.jpeg image files are accepted.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='col-1'></div>
                  <div className='col-5'>
                    <div className='border-dashed border-gray-300 card-rounded p-9 bg-lighten d-flex flex-column justify-content-center w-100'>
                      <IntlProvider locale='id'>
                        <div className='d-flex flex-row justify-content-between'>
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
                        {/* <div className='d-flex flex-row justify-content-between'>
                          <span className='text-muted fs-3 fw-bold'>Total Quantity</span>
                          <span className='fs-3 fw-bold'>
                            <FormattedNumber value={sumQuantity} />
                          </span>
                        </div> */}
                      </IntlProvider>
                    </div>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
        <div className='d-flex justify-content-end gap-3 mt-5'>
          <Link to='/raw-material/store-request/request/list'>
            <a href='#' className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </a>
          </Link>
          {isApproved && (
            <button
              className='btn btn-primary'
              disabled={!isValid}
              onClick={() => {
                // statusRef.current = 'waiting for approval'
                // handleSubmit()
                handleProcessOrder()
              }}
            >
              Process Order
            </button>
          )}
          {!isReadOnly && (
            <>
              <button
                className='btn btn-light-primary border border-primary'
                disabled={!isValid}
                onClick={() => {
                  statusRef.current = 'draft'
                  handleSubmit()
                }}
              >
                Save as Draft
              </button>
              <button
                className='btn btn-primary'
                disabled={!isValid}
                onClick={() => {
                  statusRef.current = 'waiting for approval'
                  handleSubmit()
                }}
              >
                Submit for Approval
              </button>
            </>
          )}
        </div>
      </FormikProvider>
    </>
  )
}

const StoreRequestAddWrapper = () => {
  return (
    <>
      <DetailResponseProvider>
        <RawMaterialFormProvider>
          <StoreRequestAdd />
        </RawMaterialFormProvider>
      </DetailResponseProvider>
    </>
  )
}

export {StoreRequestAddWrapper}
