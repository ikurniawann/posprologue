import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {createApprovalLogUser} from '@/app/modules/approval-user/core/_requests'
import {useAuth} from '@/app/modules/auth'
import {RawMaterialStockOpnameDetail} from '@/app/modules/raw-material-stock-opname/core/_models'
import {
  createRawMaterialStockOpname,
  updateRawMaterialStockOpname,
  updateRawMaterialStockOpnameDetail,
} from '@/app/modules/raw-material-stock-opname/core/_requests'
import {useDetailResponse} from '@/app/modules/raw-material-stock-opname/core/DetailResponseProvider'
import {useStockOpnameDetailRequest} from '@/app/modules/raw-material-stock-opname/core/ListStockOpnameDetailRequestProvider'
import {useStockOpnameDetail} from '@/app/modules/raw-material-stock-opname/core/StockOpnameDetailProvider'
import {ModalRawMaterialStockOpnameConfirmation} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/ModalRawMaterialStockOpnameConfirmation'
import {RawMaterialStockOpnameConfirmationList} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameConfirmationList'
import {RawMaterialStockOpnameDetailEditList} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameDetailEditList'
import {RawMaterialStockOpnameDetailList} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameDetailList'
import {useQueryResponseData} from '@/app/modules/raw-material-stock/core/QueryResponseProvider'
import {useFormik} from 'formik'
import moment from 'moment'
import {useCallback, useEffect, useState} from 'react'
import {Toast} from 'react-bootstrap'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import * as Yup from 'yup'
import {CvSection} from './CvSection'
import {useDropzone} from 'react-dropzone'
import {mediaUpload} from '@/app/core/media/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {KTIcon} from '@/_metronic/helpers'

const rawMaterialCategoryScheme = Yup.object().shape({
  stock_opname_date: Yup.string().required('Date tidak boleh kosong'),
  remark: Yup.string(),
})

const rawMaterialCategoryInitialValue = {
  stock_opname_date: moment().format('YYYY-MM-DD'),
  remark: '',
  upload_file_url: '',
}

const RawMaterialStockOpnameForm = () => {
  const {id} = useParams()
  const {pathname} = useLocation()
  const navigate = useNavigate()
  const {data} = useDetailResponse()
  const {auth} = useAuth()
  const outletId = auth?.employee_detail?.outlet?.outlet_id
  const details = useQueryResponseData()
  const {
    readOnly,
    confirm,
    updateConfirm,
    updateReadOnly,
    stockOpnameData,
    stockOpnameDataConfirm,
    mapStockOpnameDataConfirm,
    showAlert,
    updateShowAlert,
    mapStockOpnameDataForEdit,
  } = useStockOpnameDetail()
  const {state, updateState} = useStockOpnameDetailRequest()
  const [files, setFiles] = useState([])

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues, setFieldValue} =
    useFormik({
      validationSchema: rawMaterialCategoryScheme,
      initialValues: rawMaterialCategoryInitialValue,
      onSubmit: (values) => {
        let nullStockData = 0
        let updatedStockOpnameData: RawMaterialStockOpnameDetail[] = []
        if (stockOpnameData && stockOpnameData?.length > 0) {
          stockOpnameData?.forEach((item: RawMaterialStockOpnameDetail) => {
            const qtyAfter = item?.qty_after ? item.qty_after : 0
            const conversionData = item?.conversion ? item.conversion : 0
            const currentStock = item.qty_before ? item.qty_before : 0
            const qtyConversion = item?.unit_type === 'small' ? qtyAfter * conversionData : qtyAfter
            const updatedData = {
              ...item,
              stock_system: currentStock || 0,
              qty_before: item.unit_type === 'large' ? currentStock / conversionData : currentStock,
              qty_conversion: item.unit_type === 'large' ? qtyConversion : qtyAfter,
              qty_difference:
                item.unit_type === 'large'
                  ? qtyConversion - currentStock / conversionData
                  : item.qty_difference,
            }

            updatedStockOpnameData.push(updatedData)

            if (
              item.qty_after === null ||
              item.qty_after === undefined ||
              Number.isNaN(item.qty_after)
            ) {
              nullStockData += 1
            }
          })
        }
        mapStockOpnameDataConfirm(updatedStockOpnameData)

        if (id) {
          if (nullStockData === 0) {
            updateConfirm(true)
          } else {
            updateShowAlert(true)
          }
        } else {
          if (nullStockData === 0 && stockOpnameData?.length === details.length) {
            updateConfirm(true)
          } else {
            updateShowAlert(true)
          }
        }
      },
    })

  const confirmStockOpname = async (status: string) => {
    const stockOpnameDetail = stockOpnameDataConfirm?.map((item: RawMaterialStockOpnameDetail) => {
      return {
        guid: id ? item.stock_opname_detail_guid : undefined,
        raw_material_id: item.raw_material_id,
        unit_id: item.unit_id,
        unit_name: item.unit_name,
        unit_type: item.unit_type,
        conversion: item.conversion,
        qty_before_so: item.qty_before,
        // qty_after_so: item.unit_type === 'large' ? item.qty_conversion : item.qty_after,
        qty_after_so: item?.qty_after,
        qty_difference: parseFloat(item.qty_difference?.toString() as string),
        reason: item.reason,
      }
    })

    const outletId = (auth as any)?.detail_data?.outlet?.guid

    const body = {
      ...values,
      guid: id ? id : undefined,
      outlet_id: outletId,
      stock_opname_status: status,
      stock_opname_detail: !id ? stockOpnameDetail : undefined,
    }
    console.log(status)
    console.log(data?.stock_opname_status)
    console.log(auth)
    if (!id) {
      createRawMaterialStockOpname(body).then(({response}) => {
        if (response?.data?.stock_opname_status !== 'Draft') {
          createApprovalLogUser({
            outlet_id: outletId,
            workflow_id: '85f76356-4489-46ec-a616-f53e862e6349', // Workflow ID (hardcoded)
            request_value_id: response?.data?.guid, // RAW MATERIAL SO GUID
            request_value_data: response?.data,
            reference_document: response?.data?.stock_opname_number, // SO Number
            remarks: response?.data?.remark, // SO Remarks
            status: response?.data?.stock_opname_status?.toLowerCase(), // waiting for approval (status) [hardcoded]
          }).then(({response}) => {
            navigate('/raw-material/stock-raw-material/stock-opname')
          })
        } else {
          navigate('/raw-material/stock-raw-material/stock-opname')
        }
      })
    } else {
      const detailBody = {
        stock_opname_guid: id,
        stock_opname_detail: stockOpnameDetail,
      }
      updateRawMaterialStockOpnameDetail(detailBody).then(({response}) => {
        if (outletId) {
          updateRawMaterialStockOpname(body).then(({response}) => {
            if (data?.stock_opname_status === 'Draft' && status === 'Waiting For Approval') {
              createApprovalLogUser({
                outlet_id: outletId,
                workflow_id: '85f76356-4489-46ec-a616-f53e862e6349', // Workflow ID (hardcoded)
                request_value_id: response?.data?.guid, // RAW MATERIAL SO GUID
                request_value_data: response?.data,
                reference_document: response?.data?.stock_opname_number, // SO Number
                remarks: response?.data?.remark, // SO Remarks
                status: response?.data?.stock_opname_status?.toLowerCase(), // waiting for approval (status) [hardcoded]
              })
            }

            navigate('/raw-material/stock-raw-material/stock-opname')
          })
        } else {
          toast.error('User ini tidak memiliki data outlet')
        }
      })
    }
  }

  useEffect(() => {
    updateReadOnly(pathname.includes('/detail'))
  }, [])

  useEffect(() => {
    if (data) {
      setValues({
        stock_opname_date: moment(data?.stock_opname_date).format('YYYY-MM-DD'),
        remark: data?.remark as string,
        upload_file_url: data?.upload_file_url || '',
      })
      mapStockOpnameDataForEdit(data?.detail)
    }
  }, [data])

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length) {
      processFile(acceptedFiles)
    }
  }, [])

  const {getInputProps} = useDropzone({onDrop, multiple: false, disabled: readOnly})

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
    <div className='row'>
      <div className='col-12'>
        <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
          <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='d-flex w-100 justify-content-between align-items-center'>
                  <div className='card-title'>
                    <h2>General Information</h2>
                  </div>
                </div>
              </div>
              <div className='card-body pt-0 pb-3'>
                <div className='row'>
                  <div className='col-md-6'>
                    <div className='mb-4'>
                      <label className='required form-label'>Date</label>
                      <InputGroup
                        type='date'
                        placeholder='Category Code'
                        isValid={!Boolean(errors?.stock_opname_date)}
                        errorMessage={errors?.stock_opname_date}
                        value={values.stock_opname_date}
                        onChange={handleChange('stock_opname_date')}
                        onBlur={handleBlur('stock_opname_date')}
                        readOnly={readOnly}
                      />
                    </div>
                    <div>
                      <label className='form-label'>Remarks</label>
                      <InputTextAreaGroup
                        value={values.remark}
                        placeholder='Remarks'
                        isValid={!Boolean(errors?.remark)}
                        errorMessage={errors?.remark}
                        onChange={handleChange('remark')}
                        onBlur={handleBlur('remark')}
                        readOnly={readOnly}
                      />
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
                          disabled={readOnly}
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
                              <CvSection
                                cv_file_url={values?.upload_file_url}
                                on_delete={() => setFieldValue('upload_file_url', '')}
                              />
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
            </div>
            {id ? (
              readOnly ? (
                <RawMaterialStockOpnameConfirmationList />
              ) : (
                <RawMaterialStockOpnameDetailEditList />
              )
            ) : (
              <RawMaterialStockOpnameDetailList />
            )}

            {!readOnly && (
              <>
                <div className='d-flex justify-content-end'>
                  <Link to='/raw-material/stock-raw-material/stock-opname'>
                    <a href='#' className='btn btn-light me-5'>
                      Cancel
                    </a>
                  </Link>
                  <button className='btn btn-primary'>Submit</button>
                </div>
                <div className='d-flex justify-content-end'>
                  {/* <ToastContainer position='bottom-center'> */}
                  <Toast
                    animation={true}
                    bg='danger'
                    onClose={() => updateShowAlert(false)}
                    show={showAlert}
                    delay={3000}
                    autohide
                  >
                    <Toast.Body>
                      <span className='fs-4 text-white'>Semua stok aktual harus diisi</span>
                    </Toast.Body>
                  </Toast>
                </div>
              </>
            )}
          </div>
        </form>
      </div>

      <ModalRawMaterialStockOpnameConfirmation
        show={confirm}
        closeModal={() => updateConfirm(false)}
        onSuccess={confirmStockOpname}
      />
    </div>
  )
}

export default RawMaterialStockOpnameForm
