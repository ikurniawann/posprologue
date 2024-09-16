import {isNotEmpty} from '@/_metronic/helpers'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {useSwal} from '@/app/core/SwalProvider'
import {removeDots} from '@/app/utils'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {uniqueId} from 'lodash'
import moment from 'moment'
import {useEffect, useMemo, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {useTransferReceiveForm} from '../../core/TransferReceiveFormProvider'
import {updateTransfer} from '../../core/_requests'
import {DropdownEmployeeDestination} from './DropdownEmployeeDestination'
import {DropdownEmployeeRequest} from './DropdownEmployeeRequest'
import {DropdownEmployeeSource} from './DropdownEmployeeSource'
import {DropdownOutlet} from './DropdownOutlet'
import {RowDetails} from './RowDetails'
import {createTransferDetail, updateTransferDetail} from '@/app/modules/transfer/core/_requests'
import {CvSection} from './CvSection'
// import { ClosingBookOrderLast } from '@/app/modules/closing-book-period/core/_models'
// import { getClosingBookPeriodLast } from '@/app/modules/closing-book-period/core/_requests'
import {Spinner} from 'react-bootstrap'

const receiveScheme = Yup.object().shape({
  outlet_source: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet source tidak boleh kosong'),
  outlet_destination: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet destination tidak boleh kosong'),
  // outlet_request: Yup.object()
  //   .shape({
  //     label: Yup.string(),
  //     value: Yup.string(),
  //   })
  //   .notRequired()
  //   .default(undefined),
  // pic_request: Yup.object()
  //   .shape({
  //     label: Yup.string(),
  //     value: Yup.string(),
  //   })
  //   .notRequired()
  //   .default(undefined),
  pic_source: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('PIC source tidak boleh kosong')
    .default(undefined),
  pic_destination: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('PIC destination tidak boleh kosong')
    .default(undefined),
  request_date: Yup.string().notRequired().default(''),
  transfer_date: Yup.string()
    .required('Request Date tidak boleh kosong')
    .default(moment().format('yyyy-MM-DD')),
  receive_date: Yup.string()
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
        price: Yup.number().notRequired(),
        quantity_request: Yup.number().notRequired(),
        quantity_transfer: Yup.number().notRequired(),
        unit: Yup.object().shape({value: Yup.string(), label: Yup.string()}).required(),
        type: Yup.string().notRequired(),
      })
    )
    .required(),
})

const receiveInitialValue: any = {
  outlet_source: undefined,
  outlet_request: undefined,
  outlet_destination: undefined,
  pic_request: undefined,
  pic_source: undefined,
  pic_destination: undefined,
  request_date: moment().format('yyyy-MM-DD'),
  transfer_date: moment().format('yyyy-MM-DD'),
  receive_date: moment().format('yyyy-MM-DD'),
  remark: '',
  upload_file_url: '',
  details: [
    {
      id: uniqueId(),
      raw_material: undefined,
      category: '',
      quantity_request: '0',
      subtotal_request: 0,
      quantity_transfer: '0',
      subtotal_transfer: 0,
      price: '0',
      unit: undefined,
      type: '',
    },
  ],
}

const TransferReceiveForm = () => {
  const {swal} = useSwal()
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const {data, refetch} = useDetailResponse()
  const {
    updateTransferDropdownRequestFormValue,
    updateTransferDropdownSourceFormValue,
    updateTransferDropdownDestinationFormValue,
  } = useTransferReceiveForm()
  const requestDateRef = useRef<any>()
  const transferDateRef = useRef<any>()
  const receiveDateRef = useRef<any>()
  const statusRef = useRef<string>('draft')
  const [isLoadingDate, setLoadingDate] = useState<boolean>(false)
  // const [closingBookOrderLast, setClosingBookOrderLast] = useState<ClosingBookOrderLast>()
  const [keyDate, setKeyDate] = useState(Date.now())

  const formik = useFormik({
    validationSchema: receiveScheme,
    initialValues: receiveInitialValue,
    validateOnMount: true,
    validateOnChange: true,
    onSubmit: async (values: any) => {
      try {
        if (id) {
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
                request: parseFloat(x.quantity_request?.toString()),
                subtotal_request: parseFloat(x.subtotal_request?.toString()),
                transfer: parseFloat(x.quantity_transfer?.toString()),
                subtotal_transfer: parseFloat(x.subtotal_transfer?.toString()),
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
              request: parseFloat(x.quantity_request?.toString()),
              subtotal_request: parseFloat(x.subtotal_request?.toString()),
              transfer: parseFloat(x.quantity_transfer?.toString()),
              subtotal_transfer: parseFloat(x.subtotal_transfer?.toString()),
              receive: parseFloat(x.quantity_transfer?.toString()),
              subtotal_receive: parseFloat(x.subtotal_transfer?.toString()),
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

          const formattedRequestDateTime =
            moment(values?.request_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'
          const formattedTransferDateTime =
            moment(values?.transfer_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'
          const formattedReceiveDateTime =
            moment(values?.receive_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'

          const bodyUpdate = {
            guid: id,
            outlet_request_id: values?.outlet_request?.value,
            pic_request_id: values?.pic_request?.value,
            outlet_source_id: values?.outlet_source?.value,
            outlet_source_name: values?.outlet_source?.label,
            pic_source_id: values?.pic_source?.value,
            outlet_destination_id: values?.outlet_destination?.value,
            pic_destination_id: values?.pic_destination?.value,
            request_date: formattedRequestDateTime,
            transfer_date: formattedTransferDateTime,
            received_date: formattedReceiveDateTime,
            param_subtotal: statusRef.current === 'Finished' ? paramSubtotal : 0,
            remarks: values?.remark,
            upload_file_url: values?.upload_file_url,
            status_transfer: statusRef.current,
          }

          updateTransfer(bodyUpdate)
            .then((data) => {
              navigate('/raw-material/transfer/receive/list')
            })
            .catch((err) => console.error(err))

          return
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
    handleBlur,
    handleSubmit,
    touched,
    setValues,
  } = formik

  // console.log(errors)

  useEffect(() => {
    if (data) {
      let outputRequestDateString = ''
      if (data.request_date) {
        const momentEnd = moment.utc(data.request_date)
        // if (values.outlet_request && values.outlet_request.label)
        requestDateRef.current?.setStartDate(momentEnd)
        outputRequestDateString = momentEnd.format('yyyy-MM-DD')
      }
      let outputTransferDateString = ''
      if (data.transfer_date) {
        const momentEnd = moment.utc(data.transfer_date)
        transferDateRef.current?.setStartDate(momentEnd)
        outputTransferDateString = momentEnd.format('yyyy-MM-DD')
      }
      let outputReceiveDateString = ''
      if (data.received_date) {
        const momentEnd = moment.utc(data.received_date)
        receiveDateRef.current?.setStartDate(momentEnd)
        outputReceiveDateString = momentEnd.format('yyyy-MM-DD')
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
      if (data.outlet_destination_id) {
        updateTransferDropdownDestinationFormValue({
          value: data.outlet_destination_id,
          label: data.outlet_destination_name,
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
        outlet_destination: {
          value: data.outlet_destination_id,
          label: data.outlet_destination_name,
        },
        pic_request: {
          value: data.pic_request_id,
          label: data.pic_request_name,
        },
        pic_source: {
          value: data.pic_source_id,
          label: data.pic_source_name,
        },
        pic_destination: {
          value: data.pic_destination_id,
          label: data.pic_destination_name,
        },
        request_date: outputRequestDateString || moment().format('yyyy-MM-DD'),
        transfer_date: outputTransferDateString || moment().format('yyyy-MM-DD'),
        receive_date: outputReceiveDateString || moment().format('yyyy-MM-DD'),
        remark: data.remark,
        upload_file_url: data.upload_file_url,
        details: data?.detail?.map((x) => ({
          id: x.transfer_detail_guid,
          raw_material: {
            label: x.raw_material_name,
            value: x.raw_material_id,
            large_unit_id: x.unit_type === 'large' ? x.unit_id : '',
            large_unit_name: x.unit_type === 'large' ? x.unit_name : '',
            small_unit_id: x.unit_type === 'small' ? x.unit_id : '',
            small_unit_name: x.unit_type === 'small' ? x.unit_name : '',
            conversion: x.conversion || 0,
            type: x.unit_type,
          },
          price: x.price || 0,
          category: '',
          quantity_request: x.request || 0,
          subtotal_request: x.subtotal_request || 0,
          quantity_transfer: x.transfer || 0,
          subtotal_transfer: x.subtotal_transfer || 0,
          unit: {
            label: x.unit_name,
            value: x.unit_id,
            other: x.unit_type,
          },
        })),
      }
      setValues(detailData)
      // console.log(detailData)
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
      // getClosingBookOrderLast()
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
    let quantity = 0
    values?.details?.forEach((x) => {
      quantity += parseInt(removeDots(x?.quantity_transfer?.toString()) || '0')
    })

    return quantity
  }, [values?.details])

  const paramSubtotal = useMemo(() => {
    let conversion = 0
    values?.details?.forEach((x) => {
      const price = parseInt(removeDots(x?.price?.toString()) || '0')
      const qty = parseInt(removeDots(x?.subtotal_transfer?.toString()) || '0')

      const conv = qty
      // const conv = price * qty
      conversion += conv
    })

    return conversion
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
              {values.outlet_request && values.outlet_request.label && (
                <div className='row'>
                  <div className='col-4'>
                    <DropdownOutlet
                      label='Outlet Request'
                      currentValue={values.outlet_request || null}
                      onValueChange={(newValue) => {
                        setFieldValue('outlet_request', newValue)
                        updateTransferDropdownRequestFormValue(newValue)
                      }}
                      onBlur={handleBlur('outlet_request')}
                      errorMessage={
                        touched?.outlet_request ? errors?.outlet_request?.toString() : ''
                      }
                      isValid={!Boolean(errors.outlet_request)}
                      isDisabled={true}
                    />
                  </div>
                  <div className='col-4'>
                    <DropdownEmployeeRequest
                      key={JSON.stringify(values.outlet_request)}
                      label='PIC Request'
                      currentValue={values.pic_request || null}
                      onValueChange={(newValue) => {
                        setFieldValue('pic_request', newValue)
                      }}
                      onBlur={handleBlur('pic_request')}
                      errorMessage={touched?.pic_request ? errors?.pic_request?.toString() : ''}
                      isValid={Boolean(values.pic_request)}
                      isDisabled={true}
                    />
                  </div>
                  <div className='col-4'>
                    <label className='required form-label'>Request Date</label>
                    <SingleDatePicker
                      pickerRef={requestDateRef}
                      startDate={moment().format('MM/DD/yyyy')}
                      onCallback={(request_date) => {
                        const outputDateString = moment(request_date).format('yyyy-MM-DD')
                        if (!isReadOnly) setFieldValue('request_date', outputDateString)
                      }}
                      disabled={true}
                      placeholder='Select request date'
                    />
                    {!Boolean(values.request_date) && touched?.request_date && (
                      <span className='text-danger mt-2'>{errors?.request_date?.toString()}</span>
                    )}
                  </div>
                </div>
              )}
              <div className='row'>
                <div className='col-4'>
                  <DropdownOutlet
                    label='Outlet Source'
                    currentValue={values.outlet_source || null}
                    onValueChange={(newValue) => {
                      setFieldValue('outlet_source', newValue)
                      updateTransferDropdownSourceFormValue(newValue)
                    }}
                    onBlur={handleBlur('outlet_source')}
                    errorMessage={touched?.outlet_source ? errors?.outlet_source?.toString() : ''}
                    isValid={!Boolean(errors.outlet_source)}
                    isDisabled={true}
                  />
                </div>
                <div className='col-4'>
                  <DropdownEmployeeSource
                    key={JSON.stringify(values.outlet_source)}
                    label='PIC Source'
                    currentValue={values.pic_source || null}
                    onValueChange={(newValue) => {
                      setFieldValue('pic_source', newValue)
                    }}
                    onBlur={handleBlur('pic_source')}
                    errorMessage={touched?.pic_source ? errors?.pic_source?.toString() : ''}
                    isValid={Boolean(values.pic_source)}
                    isDisabled={true}
                  />
                </div>
                <div className='col-4'>
                  <label className='required form-label'>Transfer Date</label>
                  <SingleDatePicker
                    pickerRef={transferDateRef}
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(transfer_date) => {
                      const outputDateString = moment(transfer_date).format('yyyy-MM-DD')
                      if (!isReadOnly) setFieldValue('transfer_date', outputDateString)
                    }}
                    disabled={true}
                    placeholder='Select transfer date'
                  />
                  {!Boolean(values.transfer_date) && touched?.transfer_date && (
                    <span className='text-danger mt-2'>{errors?.transfer_date?.toString()}</span>
                  )}
                </div>
              </div>
              <div className='row'>
                <div className='col-4'>
                  <DropdownOutlet
                    label='Outlet Destination'
                    currentValue={values.outlet_destination || null}
                    onValueChange={(newValue) => {
                      if (
                        values?.outlet_destination &&
                        newValue.value !== values?.outlet_destination?.value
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
                              setFieldValue('outlet_destination', newValue)
                              updateTransferDropdownDestinationFormValue(newValue)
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
                            }
                          })
                      } else {
                        setFieldValue('outlet_destination', newValue)
                        updateTransferDropdownDestinationFormValue(newValue)
                      }
                    }}
                    onBlur={handleBlur('outlet_destination')}
                    errorMessage={
                      touched?.outlet_destination ? errors?.outlet_destination?.toString() : ''
                    }
                    isValid={!Boolean(errors.outlet_destination)}
                    isDisabled={true}
                  />
                </div>
                <div className='col-4'>
                  <DropdownEmployeeDestination
                    key={JSON.stringify(values.outlet_destination)}
                    label='PIC Destination'
                    currentValue={values.pic_destination || null}
                    onValueChange={(newValue) => {
                      setFieldValue('pic_destination', newValue)
                    }}
                    onBlur={handleBlur('pic_destination')}
                    errorMessage={
                      touched?.pic_destination ? errors?.pic_destination?.toString() : ''
                    }
                    isValid={Boolean(values.pic_destination)}
                    isDisabled={isReadOnly}
                  />
                </div>
                <div className='col-4'>
                  <label className='required form-label'>Receive Date</label>
                  {isLoadingDate && (
                    <Spinner animation='border' color='primary' size='sm' className='ml-2' />
                  )}
                  {!isLoadingDate && (
                    <SingleDatePicker
                      key={keyDate}
                      pickerRef={receiveDateRef}
                      // minDate={!Boolean(closingBookOrderLast?.last_close_period_date) ? undefined : moment(moment(closingBookOrderLast?.last_close_period_date).add(1, 'days').format('yyyy-MM-DD') + 'T00:00:00.000Z')}
                      onCallback={(receive_date) => {
                        const outputDateString = moment(receive_date).format('yyyy-MM-DD')
                        if (!isReadOnly) setFieldValue('receive_date', outputDateString)
                      }}
                      disabled={isReadOnly}
                      placeholder='Select receive date'
                    />
                  )}
                  {!Boolean(values.receive_date) && touched?.receive_date && (
                    <span className='text-danger mt-2'>{errors?.receive_date?.toString()}</span>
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
                  {/* {!isReadOnly && (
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
                  )} */}
                </div>
              )}
            />
            <div className='card-body pt-0'>
              <div className='row mt-0'>
                <div className='col-6'>
                  <InputTextAreaGroup
                    value={values.remark}
                    label='Description'
                    placeholder='Input description'
                    required={false}
                    onChange={(e) => {
                      setFieldValue('remark', e.target.value)
                    }}
                    disabled
                    readOnly={true}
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
                        <span className='text-muted fs-3 fw-bold'>Total Quantity Transfer</span>
                        <span className='fs-3 fw-bold'>
                          <FormattedNumber value={sumQuantity} />
                        </span>
                      </div>
                    </IntlProvider>
                  </div>
                </div>
                <div className='col-6 mt-2'>
                  <label className='form-label'>Attachment File</label>

                  <div className='pt-0'>
                    <div className='fv-row mb-2 position-relative'>
                      <input
                        className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                        style={{display: 'block'}}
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
                              <span className='fs-7 fw-semibold text-gray-400'>Empty files</span>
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
          </div>
          <div className='d-flex justify-content-end gap-3 mt-5'>
            <Link to='/raw-material/transfer/receive/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <>
                {/* <button
                  className='btn btn-light-primary border border-primary'
                  disabled={!isValid}
                  onClick={() => {
                    statusRef.current = 'Draft Request'
                    handleSubmit()
                  }}
                >
                  Save as Draft
                </button> */}
                <button
                  className='btn btn-primary'
                  disabled={!isValid}
                  onClick={() => {
                    statusRef.current = 'Finished'
                    handleSubmit()
                  }}
                >
                  Receive
                </button>
              </>
            )}
          </div>
        </div>
      </FormikProvider>
    </>
  )
}

export {TransferReceiveForm}
