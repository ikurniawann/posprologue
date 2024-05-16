import { KTCard, KTIcon } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { uniqueId } from 'lodash'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { DropdownOutlet } from './components/DropdownOutlet'
import { DropdownPic } from './components/DropdownPic'
import { DropdownRawMaterial } from './components/DropdownRawMaterial'
import { DropdownSupplier } from './components/DropdownSupplier'
import * as Yup from 'yup'
import { FieldArray, Form, Formik, FormikContext, FormikProvider, useFormik } from 'formik'
import moment from 'moment'
import { formatRupiah, removeDots } from '@/app/utils'
import { RowDetails } from './components/RowDetails'
import {
  createProductModifier,
} from '../core/_requests'
import { RESP, WORKFLOW } from '@/_metronic/helpers/network/network-consts'
import { DetailResponseProvider, useDetailResponse } from '../core/DetailResponseProvider'
import { ProductModifierFormProvider, useProductProviderForm } from '../core/ProductModifierFormProvider'
import clsx from 'clsx'
import { useAuth } from '../../auth'
import { useSwal } from '@/app/core/SwalProvider'
import { toast } from 'react-toastify'
import { useDropzone } from 'react-dropzone'
import { mediaUpload } from '@/app/core/media/_requests'
import { CvSection } from './components/CvSection'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'

const productModifierInitialValues = {
  name: '',
  isActive: false,
  details: [
    {
      name: '',
      min_quantity: 0,
      max_quantity: 0,
      sold_out: false
    }
  ]
}

const productModifierSchemes = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  isActive: Yup.boolean().required('isActive tidak boleh kosong').default(false),
  details: Yup.array()
    .of(
      Yup.object().shape({
        name: Yup.string().required("Nama tidak boleh kosong"),
        min_quantity: Yup.number().required('Min Quantity tidak boleh kosong'),
        max_quantity: Yup.number().required('Max Quantity tidak boleh kosong'),
        sold_out: Yup.boolean().required('Sold out tidak boleh kosong').default(false),
      })
    )
    .required(),
})

const ProductModifierEdit = () => {
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [isApproved, setIsApproved] = useState<boolean>(false)

  const { id } = useParams()
  const { data } = useDetailResponse()
  const { toDelete } = useProductProviderForm()
  const { currentUser } = useAuth()
  const { swal } = useSwal()

  const navigate = useNavigate()
  const statusRef = useRef<string>('draft')

  const [files, setFiles] = useState([])

  const formik = useFormik({
    validationSchema: productModifierSchemes,
    initialValues: productModifierInitialValues,
    validateOnMount: true,
    validateOnChange: true,
    onSubmit: async (values: any) => {
      try {
        const body = {
          // outlet_id: values?.outlet?.value,
          // outlet_name: values?.outlet?.label,
          // supplier_id: values?.supplier?.value,
          // supplier_name: values?.supplier?.label,
          // pic_id: values?.pic?.value,
          // pic_name: values?.pic?.label,
          // po_date: moment(values?.po_date).local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
          // due_date_receive: moment(values?.due_date_receive)
          //   .local()
          //   .format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
          // down_payment: values?.down_payment,
          // remarks: values?.remarks,
          // upload_file_url: values?.upload_file_url,
          // details: values?.details?.map((x) => ({
          //   raw_material_id: x.raw_material?.value,
          //   unit_large_id: x.raw_material?.unit_large_id,
          //   unit_large_name: x.raw_material?.unit_large_name,
          //   unit_type: 'large',
          //   conversion: x.raw_material?.conversion,
          //   quantity: parseInt(removeDots(x.quantity?.toString())),
          //   price: parseInt(removeDots(x.price?.toString())),
          //   tax: parseInt(removeDots(x.tax?.toString())),
          // })),
          // status: statusRef.current,
        }

        // if (id) {
        //   // filter details, create or update
        //   const toCreate: any[] = [],
        //     toUpdate: any[] = []
        //   values?.details?.forEach((x) => {
        //     if (x.id?.startsWith('detail-po-')) {
        //       toCreate.push({
        //         raw_material_id: x.raw_material?.value,
        //         unit_large_id: x.raw_material?.unit_large_id,
        //         unit_large_name: x.raw_material?.unit_large_name,
        //         unit_type: 'large',
        //         conversion: x.raw_material?.conversion,
        //         quantity: parseInt(removeDots(x.quantity?.toString())),
        //         price: parseInt(removeDots(x.price?.toString())),
        //         tax: parseInt(removeDots(x.tax?.toString())),
        //       })
        //       return
        //     }

        //     toUpdate.push({
        //       po_detail_guid: x.id,
        //       raw_material_id: x.raw_material?.value,
        //       unit_large_id: x.raw_material?.unit_large_id,
        //       unit_large_name: x.raw_material?.unit_large_name,
        //       unit_type: 'large',
        //       conversion: x.raw_material?.conversion,
        //       quantity: parseInt(removeDots(x.quantity?.toString())),
        //       price: parseInt(removeDots(x.price?.toString())),
        //       tax: parseInt(removeDots(x.tax?.toString())),
        //       outstanding_quantity: x.outstanding_quantity,
        //     })
        //   })

        //   if (toCreate?.length) {
        //     const toCreateBody = {
        //       purchase_order_id: id,
        //       details: toCreate,
        //     }

        //     await createPurchaseOrderDetail(toCreateBody)
        //   }

        //   if (toDelete?.length || toUpdate?.length) {
        //     const toUpdateDeleteBody = {
        //       update: toUpdate,
        //       delete: toDelete,
        //     }

        //     await updateDeletePurchaseOrderDetail(toUpdateDeleteBody)
        //   }

        //   // create new details

        //   delete body.details
        //   body.down_payment = body.down_payment?.toString()

        //   const res = await updatePurchaseOrder(id, body)
        //   if (res?.response?.code === RESP.SUCCESS) {
        //     if (statusRef.current === 'waiting for approval') {
        //       toast.success('PO berhasil diubah')
        //       const createApprovalLogBody = {
        //         outlet_id: body.outlet_id,
        //         workflow_id: WORKFLOW.APPROVAL,
        //         request_value_id: id,
        //         request_value_data: res?.response?.data,
        //         reference_document: res?.response?.data?.po_number,
        //         remarks: body.remarks,
        //         status: 'waiting for approval',
        //       }

        //       await createApprovalLog(createApprovalLogBody)
        //     }
        //     if (statusRef.current === 'finished') {
        //       toast.success('PO berhasil di-close')
        //     }
        //     navigate('/raw-material/purchase-order/list')
        //   }
        //   return
        // }

        // const res = await createProductModifier(body)
        // if (res?.response?.code === RESP.SUCCESS) {
        //   if (statusRef.current === 'waiting for approval') {
        //     toast.success('PO berhasil dibuat')
        //     const createApprovalLogBody = {
        //       outlet_id: body.outlet_id,
        //       workflow_id: WORKFLOW.APPROVAL,
        //       request_value_id: res?.response?.data?.guid,
        //       request_value_data: res?.response?.data,
        //       reference_document: res?.response?.data?.po_number,
        //       remarks: body.remarks,
        //       status: 'waiting for approval',
        //     }
        //   }
        //   navigate('/raw-material/purchase-order/list')
        // }
      } catch (error) {
        console.error(error)
      }
    },
  })
  const { values, handleChange, errors, setFieldValue, isValid, handleSubmit, touched, setValues } =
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
      setFieldValue('outlet', { label: outlet?.outlet_name, value: outlet?.outlet_id })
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

  const { getInputProps } = useDropzone({ onDrop, multiple: false, disabled: isReadOnly })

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
    // if (data) {
    //   if (
    //     data?.po_status === 'waiting for approval' &&
    //     !window?.location?.pathname?.includes('/detail')
    //   ) {
    //     // navigate(`/raw-material/purchase-order/detail/${id}`, {replace: true})
    //     window.location.href = `/raw-material/purchase-order/detail/${id}`
    //     return
    //   }
    //   const detailData: any = {
    //     outlet: { label: data?.outlet_name, value: data?.outlet_id },
    //     pic: { label: data?.pic_name, value: data?.pic_id },
    //     supplier: { label: data?.supplier_name, value: data?.supplier_id },
    //     due_date_receive: moment(data?.due_date_receive).format('MM/DD/yyyy'),
    //     down_payment: data?.down_payment,
    //     po_date: moment(data?.po_date).format('MM/DD/yyyy'),
    //     remarks: data?.remarks,
    //     upload_file_url: data?.upload_file_url,
    //     details: data?.po_details?.map((x) => ({
    //       id: x.guid,
    //       raw_material: {
    //         label: x.raw_material_name,
    //         value: x.raw_material_id,
    //         unit_large_id: x.unit_large_id,
    //         unit_large_name: x.unit_large_name,
    //         conversion: Math.round(x.conversion || 0),
    //       },
    //       quantity: Math.round(x.quantity || 0),
    //       price: Math.round(x.price || 0),
    //       tax: Math.round(x.tax || 0),
    //       outstanding_quantity: Math.round(x.outstanding_quantity || 0),
    //     })),
    //   }

    //   if (data?.po_status === 'approved') {
    //     setIsReadOnly(true)
    //     setIsApproved(true)
    //   }

    //   setValues(detailData)
    // }
  }, [data])

  // const sumSubtotal = useMemo(() => {
  //   let subtotal = 0
  //   values?.details?.forEach((x) => {
  //     const price = parseInt(removeDots(x?.price?.toString()) || '0')
  //     const qty = parseInt(removeDots(x?.quantity?.toString()) || '0')
  //     // const tax = parseInt(removeDots(x?.tax?.toString()) || '0')

  //     const sub = price * qty
  //     subtotal += sub
  //   })

  //   return subtotal
  // }, [values?.details])

  // const sumTax = useMemo(() => {
  //   let taxes = 0
  //   values?.details?.forEach((x) => {
  //     const qty = parseInt(removeDots(x?.quantity?.toString()) || '0')
  //     const tax = parseInt(removeDots(x?.tax?.toString()) || '0')

  //     const sub = tax * qty
  //     taxes += sub
  //   })

  //   return taxes
  // }, [values?.details])

  // const handleProcessOrder = () => {
  //   const copyValues: any = Object.assign({}, values)
  //   const body = {
  //     outlet_id: copyValues?.outlet?.value,
  //     outlet_name: copyValues?.outlet?.label,
  //     supplier_id: copyValues?.supplier?.value,
  //     supplier_name: copyValues?.supplier?.label,
  //     pic_id: copyValues?.pic?.value,
  //     pic_name: copyValues?.pic?.label,
  //     po_date: moment(copyValues?.po_date).local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
  //     due_date_receive: moment(copyValues?.due_date_receive)
  //       .local()
  //       .format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
  //     down_payment: copyValues?.down_payment?.toString(),
  //     remarks: copyValues?.remarks,
  //     status: 'in process',
  //   }

  //   updatePurchaseOrder(id || '', body)
  //     .then((d) => {
  //       if (d?.response?.code === RESP.SUCCESS) {
  //         toast.success('Status PO berhasil diubah menjadi "Sedang diproses"')
  //         navigate('/raw-material/purchase-order/list')
  //       }
  //     })
  //     .catch((err) => console.error(err))
  // }

  // const isInProcess = useMemo(() => {
  //   if (!data) return false
  //   return data?.po_status === 'in process'
  // }, [data])

  return (
    <>
      <FormikProvider value={formik}>
        <div className='card card-flush'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Modifier</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row mt-3'>
              <div className='col-6'>
                <InputGroup
                  label='Modifier Name'
                  isValid={!(Boolean(errors?.name) && Boolean(touched.name))}
                  errorMessage={errors?.name as string}
                  value={values.name}
                  onChange={formik.handleChange('name')}
                  onBlur={formik.handleBlur('name')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-6'>
                <label className='mb-4'>Is Active</label>
                <Toggle
                  // label="Is Active"
                  id={`isActive`}
                  checked={values.isActive}
                  onChange={formik.handleChange("isActive")}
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
                        <th>Name</th>
                        <th>Minimum Quantity</th>
                        <th>Maximum Quantity</th>
                        <th>Sold out</th>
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
                        name: '',
                        min_quantity: 0,
                        max_quantity: 0,
                        sold_out: false
                      })
                    }}
                  >
                    Add Raw Material
                  </button>
                )}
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
          {/* {isApproved && (
            <button
              className='btn btn-primary'
              disabled={!isValid}
              onClick={() => {
                // statusRef.current = 'waiting for approval'
                // handleSubmit()
                // handleProcessOrder()
              }}
            >
              Process Order
            </button>
          )} */}
          {/* {isInProcess && (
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
          )} */}
          {!isReadOnly && (
            <>
              <button
                className='btn btn-primary'
                disabled={!isValid}
                onClick={() => {
                  statusRef.current = 'waiting for approval'
                  handleSubmit()
                }}
              >
                Save
              </button>
            </>
          )}
        </div>
      </FormikProvider>
    </>
  )
}

const ProductModifierEditWrapper = () => {
  return (
    <>
      <DetailResponseProvider>
        <ProductModifierFormProvider>
          <ProductModifierEdit />
        </ProductModifierFormProvider>
      </DetailResponseProvider>
    </>
  )
}

export { ProductModifierEditWrapper }
