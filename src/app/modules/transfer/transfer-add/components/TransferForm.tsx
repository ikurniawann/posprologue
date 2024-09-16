import {KTIcon, isNotEmpty} from '@/_metronic/helpers'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {useSwal} from '@/app/core/SwalProvider'
import {useAuth} from '@/app/modules/auth'
import {removeDots} from '@/app/utils'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import {uniqueId} from 'lodash'
import moment from 'moment'
import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {useRawMaterialForm} from '../../core/RawMaterialFormProvider'
import {useTransferForm} from '../../core/TransferFormProvider'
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
import {CvSection} from './CvSection'
import {mediaUpload} from '@/app/core/media/_requests'
import {useDropzone} from 'react-dropzone'
import {RESP} from '@/_metronic/helpers/network/network-consts'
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
  outlet_destination: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet destination tidak boleh kosong')
    .default(undefined),
  transfer_date: Yup.string()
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
        quantity_transfer: Yup.number().required('Quantity Transfer tidak boleh kosong'),
        unit: Yup.object().shape({value: Yup.string(), label: Yup.string()}).required(),
        type: Yup.string().notRequired(),
      })
    )
    .required(),
})

const requestInitialValue: any = {
  outlet_source: undefined,
  pic: undefined,
  outlet_destination: undefined,
  transfer_date: moment().format('yyyy-MM-DD'),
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
      price: '0',
      unit: undefined,
      type: '',
    },
  ],
}

const TransferForm = () => {
  const {swal} = useSwal()
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const {currentUser} = useAuth()
  const {toDelete} = useRawMaterialForm()

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const {data, refetch} = useDetailResponse()
  const {updateTransferDropdownDestinationFormValue, updateTransferDropdownSourceFormValue} =
    useTransferForm()
  const transferDateRef = useRef<any>()
  const statusRef = useRef<string>('draft')
  const [isLoadingDate, setLoadingDate] = useState<boolean>(false)
  // const [closingBookOrderLast, setClosingBookOrderLast] = useState<ClosingBookOrderLast>()
  const [keyDate, setKeyDate] = useState(Date.now())

  const [files, setFiles] = useState([])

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
                unit_name: x.unit?.label,
                unit_type: x.unit?.other,
                raw_material_unit: x.unit?.other,
                conversion: x.raw_material?.conversion,
                request: parseInt(removeDots(x.quantity_request?.toString())),
                subtotal_request: parseInt(removeDots(x.subtotal_request?.toString())),
                transfer:
                  statusRef.current === 'Rejected'
                    ? 0
                    : parseInt(removeDots(x.quantity_transfer?.toString())),
                subtotal_transfer:
                  statusRef.current === 'Draft Transfer'
                    ? parseInt(removeDots(x.quantity_transfer?.toString()))
                    : 0,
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
              subtotal_request: parseInt(removeDots(x.subtotal_request?.toString())),
              transfer:
                statusRef.current === 'Rejected'
                  ? 0
                  : parseInt(removeDots(x.quantity_transfer?.toString())),
              subtotal_transfer: statusRef.current === 'Draft Transfer' ? 0 : 0,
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
            moment(data?.request_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'
          const formattedTransferDateTime =
            moment(values?.transfer_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'

          const bodyUpdate = {
            guid: id,
            outlet_request_id: data?.outlet_request_id || '',
            pic_request_id: data?.pic_request_id || '',
            outlet_source_id: values?.outlet_source?.value,
            outlet_source_name: values?.outlet_source?.label,
            pic_source_id: values?.pic?.value,
            outlet_destination_id:
              statusRef.current === 'Rejected' ? null : values?.outlet_destination?.value,
            pic_destination_id: '',
            request_date: formattedDateTime || '',
            transfer_date: statusRef.current === 'Rejected' ? null : formattedTransferDateTime,
            received_date: '',
            param_subtotal: sumConversion,
            remark: values?.remark,
            upload_file_url: values?.upload_file_url,
            status_transfer: statusRef.current,
          }

          updateTransfer(bodyUpdate)
            .then((data) => {
              navigate('/raw-material/transfer/list')
            })
            .catch((err) => console.error(err))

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
          remark: values?.remark,
          upload_file_url: values?.upload_file_url,
          status_transfer: statusRef.current,
          transfer_detail: values?.details?.map((x) => ({
            raw_material_id: x.raw_material?.value,
            unit_id: x.unit?.value,
            unit_name: x.unit?.label,
            unit_type: x.unit?.other,
            raw_material_unit: x.unit?.other,
            conversion: x.raw_material?.conversion,
            request: 0,
            subtotal_request: 0,
            transfer: parseInt(removeDots(x.quantity_transfer?.toString())),
            subtotal_transfer: statusRef.current === 'Draft Transfer' ? 0 : 0,
            receive: 0,
            subtotal_receive: 0,
          })),
        }

        createTransfer(bodyCreate)
          .then((data) => {
            navigate('/raw-material/transfer/list')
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
      let outputTransferDateString = ''
      if (data.transfer_date) {
        const momentEnd = moment.utc(data.transfer_date)
        transferDateRef?.current?.setStartDate(momentEnd)
        outputTransferDateString = momentEnd.format('yyyy-MM-DD')
      }
      let tmpOutletDestination: any = null
      if (data.outlet_destination_id) {
        updateTransferDropdownDestinationFormValue({
          value: data.outlet_destination_id,
          label: data.outlet_destination_name,
        })
        tmpOutletDestination = {
          value: data.outlet_destination_id,
          label: data.outlet_destination_name,
        }
      } else if (data.outlet_request_id) {
        updateTransferDropdownDestinationFormValue({
          value: data.outlet_request_id,
          label: data.outlet_request_name,
        })
        tmpOutletDestination = {
          value: data.outlet_request_id,
          label: data.outlet_request_name,
        }
      }
      if (data.outlet_source_id) {
        updateTransferDropdownSourceFormValue({
          value: data.outlet_source_id,
          label: data.outlet_source_name,
        })
      }
      let tmp_pic_source: any = null
      if (data.pic_source_id) {
        tmp_pic_source = {
          value: data.pic_source_id,
          label: data.pic_source_name,
        }
      } else {
        tmp_pic_source = {
          label: currentUser?.detail_data?.fullname,
          value: currentUser?.detail_data?.guid,
        }
      }

      const detailData: any = {
        outlet_destination: tmpOutletDestination,
        outlet_source: {
          value: data.outlet_source_id,
          label: data.outlet_source_name,
        },
        pic: tmp_pic_source,
        transfer_date: outputTransferDateString || moment().format('yyyy-MM-DD'),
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
            conversion: Math.round(x.conversion || 0),
            type: x.unit_type,
          },
          price: Math.round(x.price || 0),
          category: '',
          quantity_request: Math.round(x.request || 0),
          subtotal_request: Math.round(x.subtotal_request || 0),
          quantity_transfer: Math.round(x.transfer || 0),
          subtotal_transfer: Math.round(x.subtotal_transfer || 0),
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
        updateTransferDropdownSourceFormValue(selected)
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
                                  quantity_request: '0',
                                  unit: undefined,
                                  type: '',
                                },
                              ])
                            }

                            updateTransferDropdownSourceFormValue(newValue)
                          })
                      } else {
                        setFieldValue('outlet_source', newValue)
                        updateTransferDropdownSourceFormValue(newValue)
                      }
                    }}
                    onBlur={handleBlur('outlet_source')}
                    errorMessage={touched?.outlet_source ? errors?.outlet_source?.toString() : ''}
                    isValid={!Boolean(errors.outlet_source)}
                    isDisabled={
                      Boolean(
                        currentUser?.detail_data?.outlet?.outlet_id &&
                          currentUser?.detail_data?.outlet?.outlet_name
                      ) || Boolean(data)
                    }
                  />
                </div>
                <div className='col-6'>
                  <DropdownEmployee
                    key={JSON.stringify(values.outlet_source)}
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
                    label='Outlet Destination'
                    currentValue={values.outlet_destination || null}
                    onValueChange={(newValue) => {
                      if (values?.outlet_source) {
                        setFieldValue('outlet_destination', newValue)
                        updateTransferDropdownDestinationFormValue(newValue)
                      }
                    }}
                    onBlur={handleBlur('outlet_destination')}
                    errorMessage={
                      touched?.outlet_destination ? errors?.outlet_destination?.toString() : ''
                    }
                    isValid={!Boolean(errors.outlet_destination)}
                    isDisabled={Boolean(data)}
                  />
                </div>
                <div className='col-6'>
                  <label className='required form-label'>Transfer Date</label>
                  {isLoadingDate && (
                    <Spinner animation='border' color='primary' size='sm' className='ml-2' />
                  )}
                  {!isLoadingDate && (
                    <SingleDatePicker
                      key={keyDate}
                      pickerRef={transferDateRef}
                      // minDate={!Boolean(closingBookOrderLast?.last_close_period_date)? undefined : moment(moment(closingBookOrderLast?.last_close_period_date).add(1, 'days').format('yyyy-MM-DD') + 'T00:00:00.000Z')}
                      onCallback={(transfer_date) => {
                        const outputDateString = moment(transfer_date).format('yyyy-MM-DD')
                        if (!isReadOnly) setFieldValue('transfer_date', outputDateString)
                      }}
                      disabled={isReadOnly}
                      placeholder='Select request date'
                    />
                  )}
                  {!Boolean(values.transfer_date) && touched?.transfer_date && (
                    <span className='text-danger mt-2'>{errors?.transfer_date?.toString()}</span>
                  )}
                </div>
              </div>
              <div className='col-6'>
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
                                        setFieldValue('upload_file_url', data?.upload_file_url)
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
                  {data?.status_transfer !== 'Request' && !isReadOnly && (
                    <button
                      className='btn btn-primary mt-3'
                      type='button'
                      onClick={() => {
                        arrayHelpers.push({
                          id: uniqueId('detail-transfer-'),
                          raw_material: undefined,
                          category: '',
                          quantity_request: '0',
                          subtotal_request: 0,
                          quantity_transfer: '0',
                          price: '0',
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
                <div className='col-6'>
                  <InputTextAreaGroup
                    value={values.remark}
                    label='Droppoint Stock'
                    placeholder='Droppoint Stock'
                    required={false}
                    onChange={(e) => {
                      setFieldValue('remark', e.target.value)
                    }}
                    readOnly={
                      (data?.status_transfer &&
                        Boolean(data?.status_transfer !== 'Request') &&
                        Boolean(data?.status_transfer !== 'Draft Transfer') &&
                        Boolean(data?.status_transfer !== 'draft')) ||
                      isReadOnly
                    }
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
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-end gap-3 mt-5'>
            <Link to='/raw-material/transfer/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <>
                {data?.status_transfer !== 'Request' && (
                  <button
                    className='btn btn-light-primary border border-primary'
                    disabled={!isValid}
                    onClick={() => {
                      statusRef.current = 'Draft Transfer'
                      handleSubmit()
                    }}
                  >
                    Save as Draft
                  </button>
                )}
                {data?.status_transfer === 'Request' && (
                  <button
                    className='btn btn-light-danger border border-danger'
                    disabled={!isValid}
                    onClick={() => {
                      statusRef.current = 'Rejected'
                      handleSubmit()
                    }}
                  >
                    Rejected
                  </button>
                )}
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

export {TransferForm}
