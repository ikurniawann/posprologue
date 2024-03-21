import { isNotEmpty } from '@/_metronic/helpers'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { useSwal } from '@/app/core/SwalProvider'
import { useAuth } from '@/app/modules/auth'
import { removeDots } from '@/app/utils'
import { FieldArray, FormikProvider, useFormik } from 'formik'
import { uniqueId } from 'lodash'
import moment from 'moment'
import { useEffect, useMemo, useRef, useState } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import { useRawMaterialForm } from '../../core/RawMaterialFormProvider'
import { DropdownEmployee } from './DropdownEmployee'
import { DropdownOutlet } from './DropdownOutlet'
import { RowDetails } from './RowDetails'
import { updateStoreRequestTransferDetail } from '../../core/_requests'
import { updateStoreRequest } from '@/app/modules/store-request/core/_requests'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { CvSection } from './CvSection'

const storeTransferScheme = Yup.object().shape({
  outlet: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet tidak boleh kosong'),
  pic_request: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('PIC Request tidak boleh kosong')
    .default(undefined),
  pic_transfer: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('PIC Transfer tidak boleh kosong')
    .default(undefined),
  request_date: Yup.string()
    .required('Request Date tidak boleh kosong')
    .default(moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]')),
  transfer_date: Yup.string()
    .required('Transfer Date tidak boleh kosong')
    .default(moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]')),
  remark: Yup.string().default(''),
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
        price: Yup.number().notRequired(),
        quantity_request: Yup.number().notRequired(),
        quantity_transfer: Yup.number().required('Quantity Transfer tidak boleh kosong'),
        unit: Yup.object().shape({ value: Yup.string(), label: Yup.string() }).required(),
        type: Yup.string().notRequired(),
      })
    )
    .required(),
})

const storeTransferInitialValue: any = {
  outlet: undefined,
  pic_request: undefined,
  pic_transfer: undefined,
  request_date: moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
  transfer_date: moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
  remark: '',
  upload_file_url: '',
  details: [
    {
      id: uniqueId(),
      raw_material: undefined,
      category: '',
      quantity_request: '0',
      quantity_transfer: '0',
      price: '0',
      unit: undefined,
      type: '',
    },
  ],
}

const approved_by_dummy = ['Sischa', 'Yohana Gewang']

const StoreRequestTransferForm = () => {
  const { swal } = useSwal()
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const { currentUser } = useAuth()
  const { toDelete } = useRawMaterialForm()

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const { data, refetch } = useDetailResponse()
  const requestDateRef = useRef<any>()
  const transferDateRef = useRef<any>()
  const statusRef = useRef<string>('draft')

  const formik = useFormik({
    validationSchema: storeTransferScheme,
    initialValues: storeTransferInitialValue,
    validateOnMount: true,
    validateOnChange: true,
    onSubmit: async (values: any) => {
      try {
        if (id) {
          // filter details, create or update
          const toCreate: any[] = [],
            toUpdate: any[] = []
          values?.details?.forEach((x) => {
            if (x.id?.startsWith('detail-transfer-')) {
              toCreate.push({
                raw_material_id: x.raw_material?.value,
                unit_id: x.unit?.value,
                unit_name: x.unit?.label,
                unit_type: x.unit?.other,
                raw_material_unit: x.unit?.other,
                conversion: x.raw_material?.conversion,
                request: parseInt(removeDots(x.quantity_request?.toString())),
                subtotal_request: 0,
                transfer: parseInt(removeDots(x.quantity_transfer?.toString())),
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
              request: parseInt(removeDots(x.quantity_request?.toString())),
              subtotal_request: 0,
              transfer: parseInt(removeDots(x.quantity_transfer?.toString())),
              subtotal_transfer: parseInt(removeDots(x.price?.toString())) * parseInt(removeDots(x.quantity_request?.toString())),
              receive: 0,
              subtotal_receive: 0,
            })
          })

          if (toCreate?.length) {
            const toCreateBody = {
              transfer_guid: id,
              transfer_detail: toCreate,
            }

            console.log('toCreateBody', toCreateBody)
            // await createTransferDetail(toCreateBody)
          }

          if (toUpdate?.length) {
            const toUpdateBody = {
              store_request_guid: id,
              status_flag: statusRef.current,
              store_request_detail: toUpdate,
            }

            console.log('toUpdateBody', toUpdateBody)
            await updateStoreRequestTransferDetail(toUpdateBody)
          }

          if (toDelete?.length) {
            const toDeleteBody = {
              transfer_detail_guid: toDelete,
            }
            console.log('toDeleteBody', toDeleteBody)
            // await deleteTransferDetail(toDeleteBody)
          }

          const bodyUpdate = {
            guid: id,
            outlet_id: data?.outlet_id || '',
            pic_request_id: data?.pic_request_id || '',
            pic_transfer_id: values?.pic_transfer?.value || '',
            request_date: values?.request_date,
            transfer_date: values?.transfer_date,
            received_date: null,
            subtotal: sumQuantity,
            remarks: values?.remarks,
            upload_file_url: values?.upload_file_url,
            status_store_request: statusRef.current
          }


          const res = await updateStoreRequest(bodyUpdate)
          if (res?.response?.code === RESP.SUCCESS) {

            navigate('/raw-material/store-request/transfer/list')
            return
          }

          swal?.fire({
            title: res?.response?.message_id,
            icon: 'error',
            buttonsStyling: false,
            confirmButtonText: 'Ok, mengerti!',
            customClass: {
              confirmButton: 'btn fw-bold btn-primary',
            },
          })

          return
        }

        const bodyCreate = {
          outlet_request_id: '',
          pic_request_id: '',
          outlet_source_id: values?.outlet_source?.value,
          outlet_source_name: values?.outlet_source?.label,
          pic_source_id: values?.pic?.value,
          outlet_destination_id: values?.outlet_destination?.value,
          pic_destination_id: '',
          request_date: '',
          transfer_date: values?.transfer_date,
          received_date: '',
          param_subtotal: sumConversion,
          remarks: values?.remark,
          status_transfer: statusRef.current,
          transfer_detail: values?.details?.map((x) => ({
            raw_material_id: x.raw_material?.value,
            unit_id: x.unit?.value,
            unit_name: x.unit?.label,
            unit_type: x.unit?.other,
            raw_material_unit: x.unit?.other,
            conversion: x.raw_material?.conversion,
            request: parseInt(removeDots(x.quantity_request?.toString())),
            subtotal_request: 0,
            transfer: parseInt(removeDots(x.quantity_transfer?.toString())),
            subtotal_transfer: 0,
            receive: 0,
            subtotal_receive: 0,
          })),
        }

        // createTransfer(bodyCreate)
        //   .then((data) => {
        //     navigate('/raw-material/store-request/transfer/list')
        //   })
        //   .catch((err) => console.error(err))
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
    handleBlur,
    handleSubmit,
    touched,
    setValues,
  } = formik

  useEffect(() => {
    if (data) {
      let outputTransferDateString = ''
      if (data.transfer_date) {
        const momentEnd = moment(data.transfer_date)
        const inputEndDate = new Date(momentEnd.toLocaleString())
        transferDateRef.current.setStartDate(inputEndDate)
        outputTransferDateString = momentEnd.format('yyyy-MM-DD[T]HH:mm:ss[Z]')
      }
      let outputRequestDateString = ''
      if (data.request_date) {
        const momentEnd = moment(data.request_date)
        const inputEndDate = new Date(momentEnd.toLocaleString())
        requestDateRef.current.setStartDate(inputEndDate)
        outputRequestDateString = momentEnd.format('yyyy-MM-DD[T]HH:mm:ss[Z]')
      }

      let tmpOutletDestination: any = null
      if (data.outlet_id) {
        tmpOutletDestination = {
          value: data.outlet_id,
          label: data.outlet_name,
        }
      } else if (data.outlet_id) {
        tmpOutletDestination = {
          value: data.outlet_id,
          label: data.outlet_name,
        }
      }
      let tmp_pic_source: any = null
      if (data.pic_request_id) {
        tmp_pic_source = {
          value: data.pic_request_id,
          label: data.pic_request_name,
        }
      } else {
        tmp_pic_source = {
          label: currentUser?.detail_data?.fullname,
          value: currentUser?.detail_data?.guid,
        }
      }

      const detailData: any = {
        outlet_destination: tmpOutletDestination,
        outlet: {
          value: data.outlet_id,
          label: data.outlet_name,
        },
        pic_request: tmp_pic_source,
        request_date: outputRequestDateString || moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
        transfer_date: outputTransferDateString || moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
        remark: data.remark,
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
          },
          price: Math.round(x.price || 0),
          category: '',
          quantity_request: Math.round(x.request || 0),
          quantity_transfer: Math.round(x.transfer || 0),
          unit: {
            label: x.unit_name,
            value: x.unit_id,
            other: x.unit_type,
          },
        })),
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
        setFieldValue('outlet_source', selected)
        setFieldValue('pic', {
          label: currentUser?.detail_data?.fullname,
          value: currentUser?.detail_data?.guid,
        })
      }
    }
  }, [data])

  useEffect(() => {
    if (id) {
      refetch()
    }
  }, [id])

  useEffect(() => {
    if (window?.location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [window?.location])

  const sumQuantity = useMemo(() => {
    let quantity = 0
    values?.details?.forEach((x) => {
      quantity += parseInt(removeDots(x?.quantity_transfer?.toString()) || '0')
    })

    return quantity
  }, [values?.details])

  const sumConversion = useMemo(() => {
    let conversion = 0
    values?.details?.forEach((x) => {
      const price = parseInt(removeDots(x?.price?.toString()) || '0')
      const qty = parseInt(removeDots(x?.quantity_transfer?.toString()) || '0')

      const conv = price * qty
      conversion += conv
    })

    return conversion
  }, [values?.details])

  const sumTax = useMemo(() => {
    let taxes = 0
    values?.details?.forEach((x) => {
      const qty = parseInt(removeDots(x?.quantity_transfer?.toString()) || '0')
      const tax = parseInt(removeDots(x?.tax?.toString()) || '0')

      const sub = tax * qty
      taxes += sub
    })

    return taxes
  }, [values?.details])

  return (
    <>
      <FormikProvider value={formik}>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='card card-flush shadow-wit-2'>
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
                    }}
                    onBlur={handleBlur('outlet')}
                    errorMessage={touched?.outlet ? errors?.outlet?.toString() : ''}
                    isValid={!Boolean(errors.outlet)}
                    isDisabled={
                      Boolean(
                        currentUser?.detail_data?.outlet?.outlet_id &&
                        currentUser?.detail_data?.outlet?.outlet_name
                      ) || isReadOnly
                    }
                  />
                </div>
                <div className='col-md-4'>
                  <DropdownEmployee
                    key={JSON.stringify(values.outlet)}
                    label='PIC Request'
                    currentValue={values.pic_request || null}
                    onValueChange={(newValue) => {
                      setFieldValue('pic_request', newValue)
                    }}
                    onBlur={handleBlur('pic_request')}
                    errorMessage={touched?.pic_request ? errors?.pic_request?.toString() : ''}
                    isValid={Boolean(values.pic_request)}
                    isDisabled
                  />
                </div>
                <div className='col-md-4'>
                  <label className='form-label'>Request Date</label>
                  <SingleDatePicker
                    pickerRef={requestDateRef}
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(date) => {
                      const outputDateString = moment(date).format('yyyy-MM-DD[T]HH:mm:ss[Z]')
                      if (!isReadOnly) setFieldValue('request_date', outputDateString)
                    }}
                    disabled
                    placeholder='Select request date'
                  />
                  {!Boolean(values.request_date) && touched?.request_date && (
                    <span className='text-danger mt-2'>{errors?.request_date?.toString()}</span>
                  )}
                </div>
              </div>
              <div className='row'>
                <div className='col-md-6'>
                  <DropdownEmployee
                    label='PIC Transfer'
                    currentValue={values.pic_transfer || null}
                    onValueChange={(newValue) => {
                      setFieldValue('pic_transfer', newValue)
                    }}
                    onBlur={handleBlur('pic_transfer')}
                    errorMessage={touched?.pic_transfer ? errors?.pic_transfer?.toString() : ''}
                    isValid={Boolean(values.pic_transfer)}
                    isDisabled={isReadOnly}
                  />
                </div>
                <div className='col-md-6'>
                  <label className='form-label'>Transfer Date</label>
                  <SingleDatePicker
                    pickerRef={transferDateRef}
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(date) => {
                      const outputDateString = moment(date).format('yyyy-MM-DD[T]HH:mm:ss[Z]')
                      if (!isReadOnly) setFieldValue('transfer_date', outputDateString)
                    }}
                    disabled={isReadOnly}
                    placeholder='Select transfer date'
                  />
                  {!Boolean(values.transfer_date) && touched?.transfer_date && (
                    <span className='text-danger mt-2'>{errors?.transfer_date?.toString()}</span>
                  )}
                </div>
              </div>
              {/* <div className='col-md-12 mt-5'>
                <label className='form-label'>Approved by</label>
              </div> */}
              {/* {approved_by_dummy.map((data: any) => (
                <tr>
                  <td>
                    <span className='fs-5 fw-bold'>- {data}</span>
                  </td>
                </tr>
              ))} */}
            </div>
          </div>
          <div className='card card-flush mt-5 shadow-wit-2'>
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
                          <th>Transfer</th>
                          {!isReadOnly && <th></th>}
                        </tr>
                      </thead>
                      <tbody className='text-dark mb-1 fs-6'>
                        <>
                          <RowDetails
                            isReadOnly={isReadOnly}
                            arrayHelpers={arrayHelpers}
                            data={data}
                          />
                        </>
                      </tbody>
                    </table>
                  </div>
                  {/* {data?.status_store_request !== 'Request' && !isReadOnly && (
                    <button
                      className='btn btn-primary mt-3'
                      type='button'
                      onClick={() => {
                        arrayHelpers.push({
                          id: uniqueId('detail-transfer-'),
                          raw_material: undefined,
                          category: '',
                          quantity_request: '0',
                          quantity_transfer: '0',
                          price: '0',
                          unit: undefined,
                          type: '',
                        })
                      }}
                    >
                      Add Raw Material
                    </button>
                  )} */}
                </div>
              )}
            />
            <div className='card-body pt-0'>
              <div className='row mt-0'>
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
                            className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                            style={{ display: 'block' }}
                            disabled={isReadOnly}
                          />
                          <div className='dropzone' id='kt_ecommerce_add_product_media'>
                            {!Boolean(values?.upload_file_url) && (
                              <div className='dz-message needsclick'>
                                <i className='ki-duotone ki-file-up text-primary fs-3x'>
                                  <span className='path1' />
                                  <span className='path2' />
                                </i>
                                <div className='ms-4'>
                                  <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                                    Files not available.
                                  </h3>
                                  <span className='fs-7 fw-semibold text-gray-400'>
                                    Empty files
                                  </span>
                                </div>
                              </div>
                            )}
                            <div className='row'>
                              {Boolean(values?.upload_file_url) && (
                                <CvSection cv_file_url={values?.upload_file_url} />
                              )}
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
                        <span className='text-muted fs-3 fw-bold'>Total Quantity Transfer</span>
                        <span className='fs-3 fw-bold'>
                          <FormattedNumber value={sumQuantity} />
                        </span>
                      </div>
                    </IntlProvider>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-end gap-3 mt-5'>
            <Link to='/raw-material/store-request/transfer/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <>
                <button
                  className='btn btn-primary'
                  disabled={!isValid}
                  onClick={() => {
                    statusRef.current = 'In Process'
                    handleSubmit()
                  }}
                >
                  Process Transfer
                </button>
              </>
            )}
          </div>
        </div>
      </FormikProvider>
    </>
  )
}

export { StoreRequestTransferForm }

