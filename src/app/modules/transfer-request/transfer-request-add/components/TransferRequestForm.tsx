import {isNotEmpty} from '@/_metronic/helpers'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {useSwal} from '@/app/core/SwalProvider'
import {useAuth} from '@/app/modules/auth'
import {removeDots} from '@/app/utils'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {uniqueId} from 'lodash'
import moment from 'moment'
import {useEffect, useMemo, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {useRawMaterialForm} from '../../core/RawMaterialFormProvider'
import {useTransferRequestForm} from '../../core/TransferRequestFormProvider'
import {
  createTransfer,
  createTransferDetail,
  deleteTransferDetail,
  updateTransfer,
  updateTransferDetail,
} from '../../core/_requests'
import {DropdownEmployee} from './DropdownEmployee'
import {DropdownOutlet} from './DropdownOutlet'
import {RowDetails} from './RowDetails'
// import { ClosingBookOrderLast } from '@/app/modules/closing-book-period/core/_models'
// import { getClosingBookPeriodLast } from '@/app/modules/closing-book-period/core/_requests'
import {Spinner} from 'react-bootstrap'

const requestScheme = Yup.object().shape({
  outlet_source: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet source tidak boleh kosong'),
  pic: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('PIC tidak boleh kosong')
    .default(undefined),
  outlet_request: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet request tidak boleh kosong')
    .default(undefined),
  request_date: Yup.string()
    .required('Request Date tidak boleh kosong')
    .default(moment().format('yyyy-MM-DD')),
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
        quantity: Yup.number().required('Quantity tidak boleh kosong'),
        unit: Yup.object().shape({value: Yup.string(), label: Yup.string()}).required(),
        type: Yup.string().notRequired(),
      })
    )
    .required(),
})

const requestInitialValue: any = {
  outlet_source: undefined,
  pic: undefined,
  outlet_request: undefined,
  request_date: moment().format('yyyy-MM-DD'),
  remark: '',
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

const TransferRequestForm = () => {
  const {swal} = useSwal()
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const {currentUser} = useAuth()
  const {toDelete} = useRawMaterialForm()

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const {data, refetch} = useDetailResponse()
  const {updateTransferDropdownRequestFormValue, updateTransferDropdownSourceFormValue} =
    useTransferRequestForm()
  const requestDateRef = useRef<any>()
  const statusRef = useRef<string>('draft')
  const [isLoadingDate, setLoadingDate] = useState<boolean>(false)
  // const [closingBookOrderLast, setClosingBookOrderLast] = useState<ClosingBookOrderLast>()
  const [keyDate, setKeyDate] = useState(Date.now())

  const formik = useFormik({
    validationSchema: requestScheme,
    initialValues: requestInitialValue,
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
                // status_flag: statusRef.current,
                unit_name: x.unit?.label,
                unit_type: x.unit?.other,
                raw_material_unit: x.unit?.other,
                conversion: x.raw_material?.conversion,
                request: parseInt(removeDots(x?.quantity?.toString()) || '0'),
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
              // status_flag: statusRef.current,
              unit_name: x.unit?.label,
              unit_type: x.unit?.other,
              raw_material_unit: x.unit?.other,
              conversion: x.raw_material?.conversion,
              request: parseInt(removeDots(x?.quantity?.toString()) || '0'),
              subtotal_request: 0,
              transfer: 0,
              subtotal_transfer: 0,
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
            await createTransferDetail(toCreateBody)
          }

          if (toUpdate?.length) {
            const toUpdateBody = {
              transfer_guid: id,
              status_flag: statusRef.current,
              transfer_detail: toUpdate,
            }

            console.log('toUpdateBody', toUpdateBody)
            await updateTransferDetail(toUpdateBody)
          }

          if (toDelete?.length) {
            const toDeleteBody = {
              transfer_detail_guid: toDelete,
            }
            console.log('toDeleteBody', toDeleteBody)
            await deleteTransferDetail(toDeleteBody)
          }

          const formattedDateTime =
            moment(values?.request_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'

          const bodyUpdate = {
            guid: id,
            outlet_request_id: values?.outlet_request?.value,
            pic_request_id: values?.pic?.value,
            outlet_source_id: values?.outlet_source?.value,
            outlet_source_name: values?.outlet_source?.label,
            pic_source_id: '',
            outlet_destination_id: '',
            pic_destination_id: '',
            request_date: formattedDateTime,
            transfer_date: '',
            received_date: '',
            param_subtotal: 0,
            remarks: values?.remark,
            status_transfer: statusRef.current,
          }

          updateTransfer(bodyUpdate)
            .then((data) => {
              navigate('/raw-material/transfer/request/list')
            })
            .catch((err) => console.error(err))

          return
        }

        const formattedDateTime =
          moment(values?.request_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'

        const bodyCreate = {
          outlet_request_id: values?.outlet_request?.value,
          pic_request_id: values?.pic?.value,
          outlet_source_id: values?.outlet_source?.value,
          outlet_source_name: values?.outlet_source?.label,
          pic_source_id: '',
          outlet_destination_id: '',
          pic_destination_id: '',
          request_date: formattedDateTime,
          transfer_date: '',
          received_date: '',
          param_subtotal: 0,
          remarks: values?.remark,
          status_transfer: statusRef.current,
          transfer_detail: values?.details?.map((x) => ({
            raw_material_id: x.raw_material?.value,
            unit_id: x.unit?.value,
            unit_name: x.unit?.label,
            unit_type: x.unit?.other,
            raw_material_unit: x.unit?.other,
            conversion: x.raw_material?.conversion,
            request: parseInt(removeDots(x?.quantity?.toString()) || '0'),
            subtotal_request: 0,
            transfer: 0,
            subtotal_transfer: 0,
            receive: 0,
            subtotal_receive: 0,
          })),
        }

        createTransfer(bodyCreate)
          .then((data) => {
            navigate('/raw-material/transfer/request/list')
          })
          .catch((err) => console.error(err))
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
      let outputRequestDateString = ''
      if (data.request_date) {
        const momentEnd = moment.utc(data.request_date)
        requestDateRef?.current?.setStartDate(momentEnd)
        outputRequestDateString = momentEnd.format('yyyy-MM-DD')
      }
      if (data.outlet_request_id) {
        updateTransferDropdownRequestFormValue({
          value: data.outlet_request_id,
          label: data.outlet_request_name,
        })
      }
      if (data.outlet_source_id) {
        updateTransferDropdownSourceFormValue({
          value: data.outlet_source_id,
          label: data.outlet_source_name,
        })
      }

      const detailData: any = {
        outlet_request: {
          value: data.outlet_request_id,
          label: data.outlet_request_name,
        },
        outlet_source: {
          value: data.outlet_source_id,
          label: data.outlet_source_name,
        },
        pic: {
          value: data.pic_request_id,
          label: data.pic_request_name,
        },
        request_date: outputRequestDateString || moment().format('yyyy-MM-DD'),
        remark: data.remark,
        details: data?.detail?.map((x) => ({
          id: x.transfer_detail_guid,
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
        updateTransferDropdownRequestFormValue(selected)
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
    } else {
      // getClosingBookOrderLast();
    }
  }, [window?.location])

  // const getClosingBookOrderLast = async () => {
  //   setLoadingDate(true)
  //   try {
  //     const res = await getClosingBookPeriodLast().finally(() => setLoadingDate(false));
  //     setClosingBookOrderLast(res?.response?.data)
  //     setKeyDate(Date.now())
  //   } catch (error) { }
  // }

  const sumQuantity = useMemo(() => {
    console.log(values)
    let quantity = 0
    values?.details?.forEach((x) => {
      quantity += parseInt(removeDots(x?.quantity?.toString()) || '0')
    })

    return quantity
  }, [values?.details])

  const sumSubtotal = useMemo(() => {
    console.log(values)
    let subtotal = 0
    values?.details?.forEach((x) => {
      const price = parseInt(removeDots(x?.price?.toString()) || '0')
      const qty = parseInt(removeDots(x?.quantity?.toString()) || '0')
      // const tax = parseInt(removeDots(x?.tax?.toString()) || '0')

      const sub = price * qty
      subtotal += sub
    })

    return subtotal
  }, [values?.details])

  const sumTax = useMemo(() => {
    let taxes = 0
    values?.details?.forEach((x) => {
      const qty = parseInt(removeDots(x?.quantity?.toString()) || '0')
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
                <div className='col-6'>
                  <DropdownOutlet
                    label='Outlet Request'
                    currentValue={values.outlet_request || null}
                    onValueChange={(newValue) => {
                      setFieldValue('outlet_request', newValue)
                      updateTransferDropdownRequestFormValue(newValue)
                    }}
                    onBlur={handleBlur('outlet_request')}
                    errorMessage={touched?.outlet_request ? errors?.outlet_request?.toString() : ''}
                    isValid={!Boolean(errors.outlet_request)}
                    isDisabled={
                      Boolean(
                        currentUser?.detail_data?.outlet?.outlet_id &&
                          currentUser?.detail_data?.outlet?.outlet_name
                      ) || isReadOnly
                    }
                  />
                </div>
                <div className='col-6'>
                  <DropdownEmployee
                    key={JSON.stringify(values.outlet_request)}
                    label='PIC'
                    currentValue={values.pic || null}
                    onValueChange={(newValue) => {
                      setFieldValue('pic', newValue)
                    }}
                    onBlur={handleBlur('pic')}
                    errorMessage={touched?.pic ? errors?.pic?.toString() : ''}
                    isValid={Boolean(values.pic)}
                    isDisabled={isReadOnly}
                  />
                </div>
              </div>
              <div className='row'>
                <div className='col-6'>
                  <DropdownOutlet
                    label='Outlet Source'
                    currentValue={values.outlet_source || null}
                    onValueChange={(newValue) => {
                      if (
                        values?.outlet_source &&
                        newValue.value !== values?.outlet_source?.value
                      ) {
                        swal
                          ?.fire({
                            html: 'Apakah anda yakin ingin menghapus semua data Raw Material?',
                            icon: 'warning',
                            buttonsStyling: false,
                            confirmButtonText: 'Ya, hapus!',
                            cancelButtonText: 'Tidak, batal',
                            showCancelButton: true,
                            customClass: {
                              confirmButton: 'btn fw-bold btn-danger',
                              cancelButton: 'btn fw-bold btn-active-light-primary',
                            },
                          })
                          .then(async (value) => {
                            if (value.isConfirmed) {
                              setFieldValue('outlet_source', newValue)
                              setFieldValue('details', [
                                {
                                  id: uniqueId('detail-transfer-'),
                                  raw_material: undefined,
                                  category: '',
                                  quantity: '0',
                                  unit: undefined,
                                  type: '',
                                },
                              ])
                              // updateTransferDropdownSourceFormValue(newValue)
                            }
                          })
                      } else {
                        setFieldValue('outlet_source', newValue)
                        // updateTransferDropdownSourceFormValue(newValue)
                      }
                    }}
                    onBlur={handleBlur('outlet_source')}
                    errorMessage={touched?.outlet_source ? errors?.outlet_source?.toString() : ''}
                    isValid={!Boolean(errors.outlet_source)}
                    isDisabled={isReadOnly}
                  />
                </div>
                <div className='col-6'>
                  <label className='required form-label'>Request Date</label>
                  {isLoadingDate && (
                    <Spinner animation='border' color='primary' size='sm' className='ml-2' />
                  )}
                  {!isLoadingDate && (
                    <SingleDatePicker
                      key={keyDate}
                      pickerRef={requestDateRef}
                      // minDate={!Boolean(closingBookOrderLast?.last_close_period_date) ? undefined : moment(moment(closingBookOrderLast?.last_close_period_date).add(1, 'days').format('yyyy-MM-DD') + 'T00:00:00.000Z')}
                      onCallback={(request_date) => {
                        const outputDateString = moment(request_date).format('yyyy-MM-DD')
                        if (!isReadOnly) setFieldValue('request_date', outputDateString)
                      }}
                      disabled={isReadOnly}
                      placeholder='Select request date'
                    />
                  )}
                  {!Boolean(values.request_date) && touched?.request_date && (
                    <span className='text-danger mt-2'>{errors?.request_date?.toString()}</span>
                  )}
                </div>
              </div>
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
                          id: uniqueId('detail-transfer-'),
                          raw_material: undefined,
                          category: '',
                          quantity: '0',
                          unit: undefined,
                          type: '',
                        })
                      }}
                    >
                      Add Raw Material
                    </button>
                  )}
                </div>
              )}
            />
            <div className='card-body pt-0'>
              <div className='row mt-0'>
                {/* <div className='col-6'>
                  <InputTextAreaGroup
                    value={values.remark}
                    label='Description'
                    placeholder='Input description'
                    required={false}
                    onChange={(e) => {
                      setFieldValue('remark', e.target.value)
                    }}
                    readOnly={isReadOnly}
                  />
                </div>
                <div className='col-1'></div> */}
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
          </div>
          <div className='d-flex justify-content-end gap-3 mt-5'>
            <Link to='/raw-material/transfer/request/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <>
                <button
                  className='btn btn-light-primary border border-primary'
                  disabled={!isValid}
                  onClick={() => {
                    statusRef.current = 'Draft Request'
                    handleSubmit()
                  }}
                >
                  Save as Draft
                </button>
                <button
                  className='btn btn-primary'
                  disabled={!isValid}
                  onClick={() => {
                    statusRef.current = 'Request'
                    handleSubmit()
                  }}
                >
                  Submit to Request
                </button>
              </>
            )}
          </div>
        </div>
      </FormikProvider>
    </>
  )
}

export {TransferRequestForm}
