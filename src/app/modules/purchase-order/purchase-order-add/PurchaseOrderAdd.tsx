import {KTCard, KTIcon} from '@/_metronic/helpers'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {uniqueId} from 'lodash'
import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import {DropdownOutlet} from './components/DropdownOutlet'
import {DropdownPic} from './components/DropdownPic'
import {DropdownRawMaterial} from './components/DropdownRawMaterial'
import {DropdownSupplier} from './components/DropdownSupplier'
import * as Yup from 'yup'
import {FieldArray, Form, Formik, FormikContext, FormikProvider, useFormik} from 'formik'
import moment from 'moment'
import {formatRupiah, removeDots} from '@/app/utils'
import {RowDetails} from './components/RowDetails'
import {
  createApprovalLog,
  createPurchaseOrder,
  createPurchaseOrderDetail,
  updateDeletePurchaseOrderDetail,
  updatePurchaseOrder,
} from '../core/_requests'
import {RESP, WORKFLOW} from '@/_metronic/helpers/network/network-consts'
import {DetailResponseProvider, useDetailResponse} from '../core/DetailResponseProvider'
import {PurchaseOrderFormProvider, usePurchaseOrderForm} from '../core/PurchaseOrderFormProvider'
import clsx from 'clsx'
import {useAuth} from '../../auth'
import {useSwal} from '@/app/core/SwalProvider'
import {toast} from 'react-toastify'
import {useDropzone} from 'react-dropzone'
import {mediaUpload} from '@/app/core/media/_requests'
import {CvSection} from './components/CvSection'
import {RowDetailsApproval} from './components/RowDetailsApproval'

const purchaseOrderInitialValues = {
  outlet: null,
  pic: null,
  supplier: null,
  due_date_receive: moment().format('MM/DD/yyyy'),
  down_payment: '0',
  po_date: moment().format('MM/DD/yyyy'),
  remarks: '',
  upload_file_url: '',
  details: [
    {
      id: uniqueId(),
      raw_material: null,
      conversion: 0,
      quantity: 0,
      price: 0,
      tax: 0,
    },
  ],
}

const purchaseOrderSchemes = Yup.object().shape({
  outlet: Yup.object()
    .shape({value: Yup.string(), label: Yup.string()})
    .required('Outlet tidak boleh kosong'),
  pic: Yup.object()
    .shape({value: Yup.string(), label: Yup.string()})
    .required('PIC tidak boleh kosong'),
  supplier: Yup.object()
    .shape({value: Yup.string(), label: Yup.string()})
    .required('Supplier tidak boleh kosong'),
  due_date_receive: Yup.string().required('Tanggal kirim tidak boleh kosong'),
  down_payment: Yup.string().default('0'),
  po_date: Yup.string().required('Tanggal PO tidak boleh kosong'),
  remarks: Yup.string().nullable().default(''),
  details: Yup.array()
    .of(
      Yup.object().shape({
        id: Yup.string().nullable(),
        raw_material: Yup.object()
          .shape({
            value: Yup.string().required(),
            label: Yup.string().required(),
            unit_large_id: Yup.string().required(),
            unit_large_name: Yup.string().required(),
            unit_type: Yup.string().default('large').required(),
            conversion: Yup.string().required(),
          })
          .required('Raw Material tidak boleh kosong'),
        quantity: Yup.number().required('Quantity tidak boleh kosong'),
        price: Yup.number().required('Price tidak boleh kosong'),
        tax: Yup.number().required('Tax tidak boleh kosong'),
      })
    )
    .required(),
})

const PurchaseOrderAdd = () => {
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [isApproved, setIsApproved] = useState<boolean>(false)

  const {id} = useParams()
  const {data} = useDetailResponse()
  const {toDelete} = usePurchaseOrderForm()
  const {currentUser} = useAuth()
  const {swal} = useSwal()

  const navigate = useNavigate()
  const statusRef = useRef<string>('draft')

  const [files, setFiles] = useState([])

  const formik = useFormik({
    validationSchema: purchaseOrderSchemes,
    initialValues: purchaseOrderInitialValues,
    validateOnMount: true,
    validateOnChange: true,
    onSubmit: async (values: any) => {
      try {
        const body = {
          outlet_id: values?.outlet?.value,
          outlet_name: values?.outlet?.label,
          supplier_id: values?.supplier?.value,
          supplier_name: values?.supplier?.label,
          pic_id: values?.pic?.value,
          pic_name: values?.pic?.label,
          po_date: moment(values?.po_date).local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
          due_date_receive: moment(values?.due_date_receive)
            .local()
            .format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
          down_payment: values?.down_payment,
          remarks: values?.remarks,
          upload_file_url: values?.upload_file_url,
          details: values?.details?.map((x) => ({
            raw_material_id: x.raw_material?.value,
            unit_large_id: x.raw_material?.unit_large_id,
            unit_large_name: x.raw_material?.unit_large_name,
            unit_type: 'large',
            conversion: x.raw_material?.conversion,
            quantity: parseInt(removeDots(x.quantity?.toString())),
            price: parseInt(removeDots(x.price?.toString())),
            tax: parseInt(removeDots(x.tax?.toString())),
          })),
          status: statusRef.current,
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

            await createPurchaseOrderDetail(toCreateBody)
          }

          if (toDelete?.length || toUpdate?.length) {
            const toUpdateDeleteBody = {
              update: toUpdate,
              delete: toDelete,
            }

            await updateDeletePurchaseOrderDetail(toUpdateDeleteBody)
          }

          // create new details

          delete body.details
          body.down_payment = body.down_payment?.toString()

          const res = await updatePurchaseOrder(id, body)
          if (res?.response?.code === RESP.SUCCESS) {
            if (statusRef.current === 'waiting for approval') {
              toast.success('PO berhasil diubah')
              const createApprovalLogBody = {
                outlet_id: body.outlet_id,
                workflow_id: WORKFLOW.APPROVAL,
                request_value_id: id,
                request_value_data: res?.response?.data,
                reference_document: res?.response?.data?.po_number,
                remarks: body.remarks,
                status: 'waiting for approval',
              }

              await createApprovalLog(createApprovalLogBody)
            }
            if (statusRef.current === 'finished') {
              toast.success('PO berhasil di-close')
            }
            navigate('/raw-material/purchase-order/list')
          }
          return
        }

        const res = await createPurchaseOrder(body)
        if (res?.response?.code === RESP.SUCCESS) {
          if (statusRef.current === 'waiting for approval') {
            toast.success('PO berhasil dibuat')
            const createApprovalLogBody = {
              outlet_id: body.outlet_id,
              workflow_id: WORKFLOW.APPROVAL,
              request_value_id: res?.response?.data?.guid,
              request_value_data: res?.response?.data,
              reference_document: res?.response?.data?.po_number,
              remarks: body.remarks,
              status: 'waiting for approval',
            }

            await createApprovalLog(createApprovalLogBody)
          }
          navigate('/raw-material/purchase-order/list')
        }
      } catch (error) {
        console.error(error)
      }
    },
  })
  const {values, handleChange, errors, setFieldValue, isValid, handleSubmit, touched, setValues} =
    formik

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

  useEffect(() => {
    if (window?.location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [window?.location])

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

  useEffect(() => {
    if (data) {
      if (
        data?.po_status === 'waiting for approval' &&
        !window?.location?.pathname?.includes('/detail')
      ) {
        // navigate(`/raw-material/purchase-order/detail/${id}`, {replace: true})
        window.location.href = `/raw-material/purchase-order/detail/${id}`
        return
      }
      // console.log('approval_user_data', data?.approval_user_data)
      const detailData: any = {
        outlet: {label: data?.outlet_name, value: data?.outlet_id},
        pic: {label: data?.pic_name, value: data?.pic_id},
        supplier: {label: data?.supplier_name, value: data?.supplier_id},
        due_date_receive: moment(data?.due_date_receive).format('MM/DD/yyyy'),
        down_payment: data?.down_payment,
        po_date: moment(data?.po_date).format('MM/DD/yyyy'),
        remarks: data?.remarks,
        upload_file_url: data?.upload_file_url,
        details: data?.po_details?.map((x) => ({
          id: x.guid,
          raw_material: {
            label: x.raw_material_name,
            value: x.raw_material_id,
            unit_large_id: x.unit_large_id,
            unit_large_name: x.unit_large_name,
            conversion: Math.round(x.conversion || 0),
          },
          quantity: Math.round(x.quantity || 0),
          price: Math.round(x.price || 0),
          tax: Math.round(x.tax || 0),
          outstanding_quantity: Math.round(x.outstanding_quantity || 0),
        })),
        // approval_users: data?.approval_user_data?.map((x) => ({
        //   id: x.guid,
        //   job_title: x.job_title,
        //   name: x.name,
        //   status_approval: x.status_approval,
        // })),
      }

      if (data?.po_status === 'approved') {
        setIsReadOnly(true)
        setIsApproved(true)
      }

      setValues(detailData)
    }
  }, [data])

  const sumSubtotal = useMemo(() => {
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

    updatePurchaseOrder(id || '', body)
      .then((d) => {
        if (d?.response?.code === RESP.SUCCESS) {
          toast.success('Status PO berhasil diubah menjadi "Sedang diproses"')
          navigate('/raw-material/purchase-order/list')
        }
      })
      .catch((err) => console.error(err))
  }

  const isInProcess = useMemo(() => {
    if (!data) return false
    return data?.po_status === 'in process'
  }, [data])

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
              <div className='col-6'>
                <label>Outlet</label>
                <DropdownOutlet
                  currentValue={values.outlet}
                  isDisabled={isReadOnly || hasOutlet}
                  onValueChange={(newValue) => {
                    setFieldValue('outlet', newValue)
                    setFieldValue('pic', null)
                  }}
                />
                {Boolean(errors.outlet) && Boolean(touched.outlet) && (
                  <span className='text-danger mt-2'>{String(errors.outlet)}</span>
                )}
              </div>
              <div className='col-6'>
                <label>PIC</label>
                <DropdownPic
                  currentValue={values.pic}
                  isDisabled={isReadOnly}
                  onValueChange={(newValue) => {
                    setFieldValue('pic', newValue)
                  }}
                />
              </div>
            </div>
            <div className='row mt-3'>
              <div className='col-4'>
                <label>Supplier</label>
                <DropdownSupplier
                  currentValue={values.supplier}
                  isDisabled={isReadOnly}
                  onValueChange={(newValue) => {
                    setFieldValue('supplier', newValue)
                  }}
                />
                {Boolean(errors.supplier) && Boolean(touched.supplier) && (
                  <span className='text-danger mt-2'>{String(errors.supplier)}</span>
                )}
              </div>
              <div className='col-4'>
                <label>Tanggal Purchase</label>
                <SingleDatePicker
                  disabled={isReadOnly}
                  onCallback={(value) => {
                    setFieldValue('po_date', value)
                  }}
                  customInput={
                    <div className='position-relative'>
                      <span
                        className={clsx('form-control w-100 pe-10', {
                          'bg-disabled': isReadOnly,
                        })}
                        style={{zIndex: 1}}
                      >
                        {values.po_date
                          ? moment(values.po_date).format('DD MMMM yyyy')
                          : moment().format('DD MMMM yyyy')}
                      </span>
                      <input
                        type='text'
                        disabled={isReadOnly}
                        className='position-absolute form-control w-100 h-100 pe-10'
                        style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                        readOnly={true}
                      />
                    </div>
                  }
                />
              </div>
              <div className='col-4'>
                <label>Tanggal Kirim</label>
                <SingleDatePicker
                  disabled={isReadOnly}
                  onCallback={(value) => {
                    setFieldValue('due_date_receive', value)
                  }}
                  customInput={
                    <div className='position-relative'>
                      <span
                        className={clsx('form-control w-100 pe-10', {
                          'bg-disabled': isReadOnly,
                        })}
                        style={{zIndex: 1}}
                      >
                        {values.due_date_receive
                          ? moment(values.due_date_receive).format('DD MMMM yyyy')
                          : moment().format('DD MMMM yyyy')}
                      </span>
                      <input
                        type='text'
                        className='position-absolute form-control w-100 h-100 pe-10'
                        style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                        readOnly={true}
                      />
                    </div>
                  }
                />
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
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Tax</th>
                        <th>Subtotal</th>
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
                        <div className='d-flex flex-row justify-content-between mb-3'>
                          <span className='fw-semibold pe-10 text-gray-600 fs-7'>Total Items</span>
                          <span className='fw-bold fs-6 text-gray-800'>
                            <FormattedNumber value={values?.details?.length || 0} />
                          </span>
                        </div>
                        <div className='d-flex flex-row justify-content-between mb-3'>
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
                        </div>
                        <div className='d-flex flex-row justify-content-between'>
                          <span className='text-muted fs-3 fw-bold'>Grand Total</span>
                          <span className='fs-3 fw-bold'>
                            Rp. <FormattedNumber value={sumSubtotal + sumTax} />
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
        <div className='card card-flush mt-5'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Approval</h2>
            </div>
          </div>
          <FieldArray
            name='approval_users'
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
                        <th>Job Title</th>
                        <th>Name</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody className='text-dark mb-1 fs-6'>
                      <>
                        <RowDetailsApproval isReadOnly={isReadOnly} arrayHelpers={arrayHelpers} />
                      </>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          />
        </div>
        <div className='d-flex justify-content-end gap-3 mt-5'>
          <Link to='/raw-material/purchase-order/list'>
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
          {isInProcess && (
            <button
              className='btn btn-light-primary border border-primary'
              disabled={!isValid}
              onClick={() => {
                swal
                  ?.fire({
                    html: 'Apakah anda yakin ingin close PO ini?',
                    icon: 'warning',
                    buttonsStyling: false,
                    confirmButtonText: 'Ya',
                    cancelButtonText: 'Tidak, batal',
                    showCancelButton: true,
                    customClass: {
                      confirmButton: 'btn fw-bold btn-danger',
                      cancelButton: 'btn fw-bold btn-active-light-primary',
                    },
                  })
                  .then(async (value) => {
                    if (value.isConfirmed) {
                      statusRef.current = 'finished'
                      handleSubmit()
                    }
                  })
              }}
            >
              Finish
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

const PurchaseOrderAddWrapper = () => {
  return (
    <>
      <DetailResponseProvider>
        <PurchaseOrderFormProvider>
          <PurchaseOrderAdd />
        </PurchaseOrderFormProvider>
      </DetailResponseProvider>
    </>
  )
}

export {PurchaseOrderAddWrapper}
