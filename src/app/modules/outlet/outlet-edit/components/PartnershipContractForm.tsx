import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useProductForm } from '@/app/modules/product/product-edit/core/ProductFormProvider'
import { useFormik } from 'formik'
import moment from 'moment'
import { useCallback, useEffect, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { useDropzone } from 'react-dropzone'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { KTIcon, QUERIES, isNotEmpty } from '../../../../../_metronic/helpers'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import { initialFilterPartnerOrganization } from '../../core/_models'
import {
  createPartnershipContract,
  getOutletById,
  getPartnerOrganizations,
  updatePartnershipContract,
} from '../../core/_requests'

const configurationScheme = Yup.object().shape({
  partner_organization: Yup.string().required('Partner Organization tidak boleh kosong'),
  start_date: Yup.string().nullable().default(''),
  end_date: Yup.string().nullable().default(''),
  share_profit_outlet: Yup.string().required('Outlet Profit Sharing tidak boleh kosong'),
  share_profit_partner: Yup.string().required('Partner Profit Sharing tidak boleh kosong'),
  service_charge_outlet: Yup.string().required('Outlet Service Charge Sharing tidak boleh kosong'),
  service_charge_partner: Yup.string().required(
    'Partner Service Charge Sharing tidak boleh kosong'
  ),
  signed_by: Yup.string().required('Signed By tidak boleh kosong'),
  position: Yup.string().required('Position tidak boleh kosong'),
  remarks: Yup.string().nullable().default(''),
})

const configurationInitialValue = {
  partner_organization: '',
  start_date: '',
  end_date: '',
  share_profit_outlet: '',
  share_profit_partner: '',
  service_charge_outlet: '',
  service_charge_partner: '',
  signed_by: '',
  position: '',
  remarks: '',
}

const PartnershipContractFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [selectedPartnerOrganization, setSelectedPartnerOrganization] = useState<any>([])
  const [partnerOrganizationList, setPartnerOrganizationList] = useState<any>([])
  const [files, setFiles] = useState([])
  const {updateGeneralFormValid, updateGeneralFormValue} = useProductForm()

  const onDrop = useCallback((acceptedFiles) => {
    processFile(acceptedFiles)
  }, [])

  const {getInputProps} = useDropzone({onDrop})

  const processFile = async (acceptedFiles) => {
    const arrFiles: any = await Promise.all(
      acceptedFiles.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader()

          reader.onabort = () => console.log('file reading was aborted')
          reader.onerror = () => console.log('file reading has failed')
          reader.onload = () => {
            const binaryStr = reader.result
            resolve(binaryStr)
          }
          reader.readAsDataURL(file)
        })
      })
    )
    setFiles(arrFiles)
  }

  const {data: response} = useQuery(
    `${QUERIES.OUTLET_LIST}-outlet-${id}`,
    () => {
      return getOutletById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadPartnerOrganization = async () => {
    try {
      const requestBody = initialFilterPartnerOrganization
      const data = await getPartnerOrganizations(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))
      setPartnerOrganizationList(options)

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const {
    handleChange,
    handleBlur,
    handleSubmit,
    setValues,
    setFieldValue,
    values,
    errors,
    touched,
    isValid,
  } = useFormik({
    validationSchema: configurationScheme,
    initialValues: configurationInitialValue,
    onSubmit: (values) => {
      if (!id) {
        const createRequestBody = {
          outlet_guid: id,
          partner_organization_guid: values.partner_organization,
          start_date: values.start_date,
          end_date: values.end_date,
          share_profit_outlet: values.share_profit_outlet,
          share_profit_partner: values.share_profit_partner,
          service_charge_outlet: values.service_charge_outlet,
          service_charge_partner: values.service_charge_partner,
          signed_by: values.signed_by,
          remarks: values.remarks,
          file_upload: null,
          additional: null,
        }

        createPartnershipContract(createRequestBody)
          .then((data) => {
            navigate('/master-data/outlet/list')
          })
          .catch((err) => console.error(err))
        return
      }

      const updateRequestBody = {
        start_date: values.start_date,
        end_date: values.end_date,
        share_profit_outlet: values.share_profit_outlet,
        share_profit_partner: values.share_profit_partner,
        service_charge_outlet: values.service_charge_outlet,
        service_charge_partner: values.service_charge_partner,
        signed_by: values.signed_by,
        remarks: values.remarks,
        file_upload: null,
        additional: null,
      }

      updatePartnershipContract(id, updateRequestBody)
        .then((data) => {
          navigate('/master-data/outlet/list')
        })
        .catch((err) => console.error(err))
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'partner_organization') {
      setSelectedPartnerOrganization(value)
      setFieldValue('partner_organization', value.value || '')
    }
  }

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        partner_organization:
          data?.outlet_organization?.outlet_organization_data?.organization_name || '',
        start_date: '',
        end_date: '',
        share_profit_outlet: '',
        share_profit_partner: '',
        service_charge_outlet: '',
        service_charge_partner: '',
        signed_by: '',
        position: '',
        remarks: '',
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    loadPartnerOrganization()
  }, [])

  useEffect(() => {
    updateGeneralFormValid(isValid)
    updateGeneralFormValue(values)
  }, [values, isValid])

  return (
    <>
      <ModalProvider>
        <form className='form' onSubmit={handleSubmit}>
          <div className='card-body border-top p-9'>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                <span className=''>Partner Organization</span>
              </label>
              <div className='col-lg-8 fv-row'>
                <DropdownAsyncSelect
                  options={partnerOrganizationList}
                  value={selectedPartnerOrganization}
                  onChange={onChangeSelected('partner_organization')}
                  placeholder='Select/Create Partner Organization Name'
                  onBlur={handleBlur('partner_organization')}
                  isDisabled={isReadOnly}
                  isCreatable
                  onCreateOption={(inputValue) => {
                    const newValue = {label: inputValue, value: ''}
                    setSelectedPartnerOrganization(newValue)
                    setFieldValue('partner_organization', inputValue || '')
                    partnerOrganizationList.push(newValue)
                  }}
                />
                {touched.partner_organization && errors?.partner_organization && (
                  <span className='text-danger mt-2'>
                    {errors?.partner_organization?.toString()}
                  </span>
                )}
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                Start / End Date
              </label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-6 fv-row'>
                    <DateRangePicker
                      initialSettings={{
                        singleDatePicker: true,
                        showDropdowns: true,
                        startDate: moment().format('MM/dd/yyyy'),
                      }}
                      onCallback={(start) => {
                        setValues({...values, start_date: start})
                      }}
                    >
                      <div className='d-flex align-items-center position-relative w-100'>
                        <InputGroup
                          type='text'
                          placeholder={'Start Date'}
                          // value={values.start_date?.format('DD MMMM yyyy')}
                          isValid={!Boolean(errors?.start_date)}
                          errorMessage={errors?.start_date}
                          onBlur={handleBlur('start_date')}
                          readOnly={isReadOnly}
                        />
                        <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                      </div>
                    </DateRangePicker>
                  </div>
                  <div className='col-lg-6 fv-row'>
                    <DateRangePicker
                      initialSettings={{
                        singleDatePicker: true,
                        showDropdowns: true,
                        startDate: moment().format('MM/dd/yyyy'),
                      }}
                      onCallback={(start) => {
                        setValues({...values, end_date: start})
                      }}
                    >
                      <div className='d-flex align-items-center position-relative w-100'>
                        <InputGroup
                          type='text'
                          placeholder={'End Date'}
                          // value={values.end_date?.format('DD MMMM yyyy')}
                          isValid={!Boolean(errors?.end_date)}
                          errorMessage={errors?.end_date}
                          onBlur={handleBlur('end_date')}
                          readOnly={isReadOnly}
                        />
                        <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                      </div>
                    </DateRangePicker>
                  </div>
                </div>
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                Outlet / Partner Profit Sharing (%)
              </label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-6 fv-row'>
                    <InputGroup
                      type='number'
                      placeholder='Outlet Profit Sharing'
                      isValid={!Boolean(errors?.share_profit_outlet)}
                      errorMessage={errors?.share_profit_outlet}
                      value={values.share_profit_outlet}
                      onChange={handleChange('share_profit_outlet')}
                      onBlur={handleBlur('share_profit_outlet')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-lg-6 fv-row'>
                    <InputGroup
                      type='number'
                      placeholder='Partner Profit Sharing'
                      isValid={!Boolean(errors?.share_profit_partner)}
                      errorMessage={errors?.share_profit_partner}
                      value={values.share_profit_partner}
                      onChange={handleChange('share_profit_partner')}
                      onBlur={handleBlur('share_profit_partner')}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                Outlet / Partner Service Charge Sharing (%)
              </label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-6 fv-row'>
                    <InputGroup
                      type='number'
                      placeholder='Outlet Service Charge Sharing'
                      isValid={!Boolean(errors?.service_charge_outlet)}
                      errorMessage={errors?.service_charge_outlet}
                      value={values.service_charge_outlet}
                      onChange={handleChange('service_charge_outlet')}
                      onBlur={handleBlur('service_charge_outlet')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-lg-6 fv-row'>
                    <InputGroup
                      type='number'
                      placeholder='Outlet Service Charge Sharing'
                      isValid={!Boolean(errors?.service_charge_partner)}
                      errorMessage={errors?.service_charge_partner}
                      value={values.service_charge_partner}
                      onChange={handleChange('service_charge_partner')}
                      onBlur={handleBlur('service_charge_partner')}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>Signed By</label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-6 fv-row'>
                    <InputGroup
                      placeholder='Signed By'
                      isValid={!Boolean(errors?.signed_by)}
                      errorMessage={errors?.signed_by}
                      value={values.signed_by}
                      onChange={handleChange('signed_by')}
                      onBlur={handleBlur('signed_by')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-lg-6 fv-row'>
                    <InputGroup
                      placeholder='Position'
                      isValid={!Boolean(errors?.position)}
                      errorMessage={errors?.position}
                      value={values.position}
                      onChange={handleChange('position')}
                      onBlur={handleBlur('position')}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>Remarks</label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-12 fv-row'>
                    <InputGroup
                      placeholder='Remarks'
                      isValid={!Boolean(errors?.remarks)}
                      errorMessage={errors?.remarks}
                      value={values.remarks}
                      onChange={handleChange('remarks')}
                      onBlur={handleBlur('remarks')}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>Upload CV</label>
              <div className='col-lg-8'>
                <div className='fv-row mb-2 position-relative'>
                  {!isReadOnly && (
                    <input
                      {...getInputProps()}
                      className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                      style={{display: 'block'}}
                    />
                  )}
                  <div className='dropzone' id='kt_ecommerce_add_product_media'>
                    {files?.length === 0 && (
                      <div className='dz-message needsclick'>
                        <i className='ki-duotone ki-file-up text-primary fs-3x'>
                          <span className='path1' />
                          <span className='path2' />
                        </i>
                        <div className='ms-4'>
                          <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                            Drop files here or click to upload.
                          </h3>
                          <span className='fs-7 fw-semibold text-gray-400'>Upload 1 file</span>
                        </div>
                      </div>
                    )}
                    {files?.length === 1 && (
                      <div className='row'>
                        {files?.map((file, index) => (
                          <div className='col-2' key={`file-${index}`}>
                            <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                              <div className='ratio ratio-1x1 w-100'>
                                <img src={file} className='rounded object-fit-cover' />
                              </div>
                              <button
                                className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                data-kt-image-input-action='change'
                                data-bs-toggle='tooltip'
                                title='Remove'
                                onClick={() => {
                                  const copyFiles = [...files]
                                  setFiles(copyFiles.filter((_, i) => i !== index))
                                }}
                              >
                                <KTIcon iconName='abstract-11' />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                {/* <div className='text-muted fs-7'>Set the product media gallery.</div> */}
              </div>
            </div>
          </div>
          {isReadOnly ? (
            <div className='card-footer d-flex justify-content-end py-6 px-9'>
              <Link to='/master-data/outlet/list'>
                <a href='#' className='btn btn-light'>
                  {isReadOnly ? 'Back' : 'Cancel'}
                </a>
              </Link>
            </div>
          ) : (
            <div className='card-footer d-flex justify-content-end py-6 px-9'>
              <Link to='/master-data/outlet/list'>
                <a href='#' className='btn btn-light me-5'>
                  {isReadOnly ? 'Back' : 'Cancel'}
                </a>
              </Link>
              <button type='submit' className='btn btn-primary'>
                Save
              </button>
            </div>
          )}
        </form>
      </ModalProvider>
    </>
  )
}

export { PartnershipContractFormPage }

