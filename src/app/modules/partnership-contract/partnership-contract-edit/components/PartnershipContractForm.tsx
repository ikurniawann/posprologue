import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {initialFilterPartnerOrganization} from '@/app/modules/outlet/core/_models'
import {getPartnerOrganizations} from '@/app/modules/outlet/core/_requests'
import {useFormik} from 'formik'
import moment from 'moment'
import {useCallback, useEffect, useState} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {useDropzone} from 'react-dropzone'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {KTCard, KTIcon, isNotEmpty} from '../../../../../_metronic/helpers'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {createPartnershipContract, updatePartnershipContract} from '../../core/_requests'
import {useOutletContractForm} from '../core/OutletContractFormProvider'
import {DropdownOutlet} from './DropdownOutlet'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'

const partnershipContractScheme = Yup.object().shape({
  outlet: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet tidak boleh kosong')
    .default(null),
  partner_organization: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Partner Organization (Hotel) tidak boleh kosong')
    .default([]),
  start_date: Yup.string().required('Start Date tidak boleh kosong').default(''),
  end_date: Yup.string().required('End Date tidak boleh kosong').default(''),
  share_profit_outlet: Yup.string()
    .required('Outlet Profit Sharing tidak boleh kosong')
    .default(''),
  share_profit_partner: Yup.string()
    .required('Partner Profit Sharing tidak boleh kosong')
    .default(''),
  service_charge_outlet: Yup.string()
    .required('Outlet Service Charge Sharing tidak boleh kosong')
    .default(''),
  service_charge_partner: Yup.string()
    .required('Partner Service Charge Sharing tidak boleh kosong')
    .default(''),
  signed_by: Yup.string().nullable().default(''),
  position: Yup.string().nullable().default(''),
  remarks: Yup.string().nullable().default(''),
})

type PartnershipContractInitialValue = {
  outlet: any
  partner_organization: any
  start_date: string
  end_date: string
  share_profit_outlet: string
  share_profit_partner: string
  service_charge_outlet: string
  service_charge_partner: string
  signed_by: string
  position: string
  remarks: string
}

const partnershipContractInitialValue: PartnershipContractInitialValue = {
  outlet: null,
  partner_organization: null,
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
  const [partnerOrganizationList, setPartnerOrganizationList] = useState<any>([])
  const [files, setFiles] = useState([])
  const {
    updatePartnershipContractFormValid,
    updatePartnershipContractFormValue,
    partnershipContractFormValue,
    partnershipContractFormValid,
  } = useOutletContractForm()
  const {data, refetch} = useDetailResponse()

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
    validationSchema: partnershipContractScheme,
    initialValues: partnershipContractFormValue || partnershipContractInitialValue,
    validateOnMount: false,
    validateOnBlur: true,
    validateOnChange: true,
    validate(values) {
      if (values.share_profit_outlet)
        values.share_profit_outlet = parseFloat(values.share_profit_outlet).toFixed(2)
      if (values.share_profit_partner)
        values.share_profit_partner = parseFloat(values.share_profit_partner).toFixed(2)
      if (values.service_charge_outlet)
        values.service_charge_outlet = parseFloat(values.service_charge_outlet).toFixed(2)
      if (values.service_charge_partner)
        values.service_charge_partner = parseFloat(values.service_charge_partner).toFixed(2)
    },
    onSubmit: (values) => {
      if (!id) {
        const createRequestBody = {
          outlet_guid: values.outlet.value,
          partner_organization_guid: values.partner_organization.value,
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
            navigate('/master-data/outlet/partnership-contract/list')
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
          navigate('/master-data/outlet/partnership-contract/list')
        })
        .catch((err) => console.error(err))
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'partner_organization') {
      setFieldValue('partner_organization', value)
    }
  }

  useEffect(() => {
    if (id && data) {
      let outputStartDateString = ''
      let outputEndDateString = ''
      if (data.start_date) {
        const inputDate = new Date(moment(data.start_date).toLocaleString())

        const year = inputDate.getFullYear()
        const month = String(inputDate.getMonth() + 1).padStart(2, '0')
        const day = String(inputDate.getDate()).padStart(2, '0')
        const hours = String(inputDate.getHours()).padStart(2, '0')
        const minutes = String(inputDate.getMinutes()).padStart(2, '0')
        const seconds = String(inputDate.getSeconds()).padStart(2, '0')

        outputStartDateString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`
        console.log(outputStartDateString)
        setValues({
          start_date: outputStartDateString,
        })
      }
      if (data.end_date) {
        const inputDate = new Date(moment(data.end_date).toLocaleString())

        const year = inputDate.getFullYear()
        const month = String(inputDate.getMonth() + 1).padStart(2, '0')
        const day = String(inputDate.getDate()).padStart(2, '0')
        const hours = String(inputDate.getHours()).padStart(2, '0')
        const minutes = String(inputDate.getMinutes()).padStart(2, '0')
        const seconds = String(inputDate.getSeconds()).padStart(2, '0')

        outputEndDateString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`
        setValues({
          end_date: outputEndDateString,
        })
      }
      setValues({
        outlet: {
          value: data?.outlet_data?.guid,
          label: data?.outlet_data?.name,
        },
        partner_organization: {
          value: data?.partner_organization_data?.guid,
          label: data?.partner_organization_data?.organization_name,
        },
        start_date: outputStartDateString || '',
        end_date: outputEndDateString || '',
        share_profit_outlet: data.share_profit_outlet?.toString() || '',
        share_profit_partner: data.share_profit_partner?.toString() || '',
        service_charge_outlet: data.service_charge_outlet?.toString() || '',
        service_charge_partner: data.service_charge_partner?.toString() || '',
        signed_by: data.signed_by || '',
        position: '',
        remarks: data.remarks || '',
      })
    }
  }, [id, data])

  useEffect(() => {
    if (id) {
      refetch()
    }
  }, [id])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    loadPartnerOrganization()
  }, [])

  useEffect(() => {
    updatePartnershipContractFormValid(isValid)
    updatePartnershipContractFormValue(values)
  }, [values, isValid])

  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div
          className='card-header border-0 cursor-pointer'
          role='button'
          data-bs-toggle='collapse'
          data-bs-target='#kt_detail_information'
          aria-expanded='true'
          aria-controls='kt_detail_information'
        >
          <div className='card-title m-0'>
            <h3 className='fw-bolder m-0'>Partnership Contract</h3>
          </div>
        </div>
        <div id='kt_detail_information' className='collapse show'>
          <form className='form' onSubmit={handleSubmit}>
            <div className='card-body border-top p-9'>
              <div className='row mb-10'>
                <div className='col-6'>
                  <DropdownOutlet
                    currentValue={values.outlet || null}
                    onValueChange={(newValue) => {
                      setFieldValue('outlet', newValue)
                    }}
                    onBlur={handleBlur('outlet')}
                    errorMessage={touched?.outlet ? errors?.outlet?.toString() : ''}
                    isValid={!Boolean(errors.outlet)}
                    isDisabled={isReadOnly}
                  />
                </div>
                <div className='col-6'>
                  <label className='required form-label'>Partner Organization (Hotel)</label>
                  <DropdownAsyncSelect
                    options={partnerOrganizationList}
                    value={values.partner_organization}
                    onChange={onChangeSelected('partner_organization')}
                    placeholder='Select/Create Partner Organization (Hotel) Name'
                    onBlur={handleBlur('partner_organization')}
                    isDisabled={isReadOnly}
                    isCreatable
                    onCreateOption={(inputValue) => {
                      const newValue = {label: inputValue, value: ''}
                      setFieldValue('partner_organization', newValue)
                      partnerOrganizationList.push(newValue)
                    }}
                    isValid={Boolean(values.partner_organization)}
                  />
                  {!Boolean(values.partner_organization) && touched?.partner_organization && (
                    <span className='text-danger mt-2'>
                      {errors?.partner_organization?.toString()}
                    </span>
                  )}
                </div>
                <div className='col-6'>
                  <label className='required form-label'>Start Date</label>
                  {/* <SingleDatePicker
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(start_date) => {
                      const inputDate = new Date(moment(start_date).toLocaleString())

                      const year = inputDate.getFullYear()
                      const month = String(inputDate.getMonth() + 1).padStart(2, '0')
                      const day = String(inputDate.getDate()).padStart(2, '0')
                      const hours = String(inputDate.getHours()).padStart(2, '0')
                      const minutes = String(inputDate.getMinutes()).padStart(2, '0')
                      const seconds = String(inputDate.getSeconds()).padStart(2, '0')

                      const outputDateString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`
                      if (!isReadOnly) setFieldValue('start_date', outputDateString)
                    }}
                    placeholder='Select start date'
                  /> */}
                 { JSON.stringify(values.start_date)}
                  <DateRangePicker
                    initialSettings={{
                      singleDatePicker: true,
                      showDropdowns: true,
                      startDate: values.start_date
                        ? moment(values.start_date).format('MM/DD/yyyy')
                        : moment().format('MM/DD/yyyy'),
                    }}
                    onCallback={(start_date) => {
                      const inputDate = new Date(moment(start_date).toLocaleString())

                      const year = inputDate.getFullYear()
                      const month = String(inputDate.getMonth() + 1).padStart(2, '0')
                      const day = String(inputDate.getDate()).padStart(2, '0')
                      const hours = String(inputDate.getHours()).padStart(2, '0')
                      const minutes = String(inputDate.getMinutes()).padStart(2, '0')
                      const seconds = String(inputDate.getSeconds()).padStart(2, '0')

                      const outputDateString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`
                      if (!isReadOnly) setFieldValue('start_date', outputDateString)
                    }}
                  >
                    <input
                      type='text'
                      className='form-control w-100 pe-10'
                      placeholder='Select start date'
                      // value={values.start_date && moment(values.start_date).format('MM/DD/yyyy')}
                    />
                  </DateRangePicker>
                  {!Boolean(values.start_date) && touched?.start_date && (
                    <span className='text-danger mt-2'>{errors?.start_date?.toString()}</span>
                  )}
                </div>
                <div className='col-6'>
                  <label className='required form-label'>End Date</label>
                  <SingleDatePicker
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(end_date) => {
                      const inputDate = new Date(moment(end_date).toLocaleString())

                      const year = inputDate.getFullYear()
                      const month = String(inputDate.getMonth() + 1).padStart(2, '0')
                      const day = String(inputDate.getDate()).padStart(2, '0')
                      const hours = String(inputDate.getHours()).padStart(2, '0')
                      const minutes = String(inputDate.getMinutes()).padStart(2, '0')
                      const seconds = String(inputDate.getSeconds()).padStart(2, '0')

                      const outputDateString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`
                      if (!isReadOnly) setFieldValue('end_date', outputDateString)
                    }}
                    placeholder='Select end date'
                  />
                  {/* <DateRangePicker
                    initialSettings={{
                      singleDatePicker: true,
                      showDropdowns: true,
                      startDate: moment().format('MM/DD/yyyy'),
                    }}
                    onCallback={(end_date) => {
                      const inputDate = new Date(moment(end_date).toLocaleString())

                      const year = inputDate.getFullYear()
                      const month = String(inputDate.getMonth() + 1).padStart(2, '0')
                      const day = String(inputDate.getDate()).padStart(2, '0')
                      const hours = String(inputDate.getHours()).padStart(2, '0')
                      const minutes = String(inputDate.getMinutes()).padStart(2, '0')
                      const seconds = String(inputDate.getSeconds()).padStart(2, '0')

                      const outputDateString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`
                      if (!isReadOnly) setFieldValue('end_date', outputDateString)
                    }}
                  >
                    
                    <div className='d-flex align-items-center position-relative w-100'>
                      <InputGroup
                        type='text'
                        placeholder={'End Date'}
                        value={values.end_date && moment(values.end_date).format('yyyy-MM-DD')}
                        isValid={!Boolean(errors?.end_date)}
                        onBlur={handleBlur('end_date')}
                        // readOnly={isReadOnly}
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </DateRangePicker> */}
                  {!Boolean(values.end_date) && touched?.end_date && (
                    <span className='text-danger mt-2'>{errors?.end_date?.toString()}</span>
                  )}
                </div>
              </div>
              <div className='row mb-10'>
                <div className='col-6'>
                  <InputGroup
                    type='number'
                    label='Outlet Profit Sharing (%)'
                    placeholder='Outlet Profit Sharing'
                    isValid={Boolean(values.share_profit_outlet)}
                    errorMessage={
                      !Boolean(values.share_profit_outlet) && touched?.share_profit_outlet
                        ? errors?.share_profit_outlet?.toString()
                        : ''
                    }
                    value={values.share_profit_outlet}
                    onChange={handleChange('share_profit_outlet')}
                    onBlur={handleBlur('share_profit_outlet')}
                    readOnly={isReadOnly}
                  />
                </div>
                <div className='col-6'>
                  <InputGroup
                    type='number'
                    label='Partner Profit Sharing (%)'
                    placeholder='Partner Profit Sharing'
                    isValid={Boolean(values.share_profit_partner)}
                    errorMessage={
                      !Boolean(values.share_profit_partner) && touched?.share_profit_partner
                        ? errors?.share_profit_partner?.toString()
                        : ''
                    }
                    value={values.share_profit_partner}
                    onChange={handleChange('share_profit_partner')}
                    onBlur={handleBlur('share_profit_partner')}
                    readOnly={isReadOnly}
                  />
                </div>
              </div>
              <div className='row mb-10'>
                <div className='col-6'>
                  <InputGroup
                    type='number'
                    label='Outlet Service Charge Sharing (%)'
                    placeholder='Outlet Service Charge Sharing'
                    isValid={Boolean(values.service_charge_outlet)}
                    errorMessage={
                      !Boolean(values.service_charge_outlet) && touched?.service_charge_outlet
                        ? errors?.service_charge_outlet?.toString()
                        : ''
                    }
                    value={values.service_charge_outlet}
                    onChange={handleChange('service_charge_outlet')}
                    onBlur={handleBlur('service_charge_outlet')}
                    readOnly={isReadOnly}
                  />
                </div>
                <div className='col-6'>
                  <InputGroup
                    type='number'
                    label='Outlet Service Charge Sharing (%)'
                    placeholder='Outlet Service Charge Sharing'
                    isValid={Boolean(values.service_charge_partner)}
                    errorMessage={
                      !Boolean(values.service_charge_partner) && touched?.service_charge_partner
                        ? errors?.service_charge_partner?.toString()
                        : ''
                    }
                    value={values.service_charge_partner}
                    onChange={handleChange('service_charge_partner')}
                    onBlur={handleBlur('service_charge_partner')}
                    readOnly={isReadOnly}
                  />
                </div>
              </div>
              <div className='row mb-10'>
                <div className='col-6'>
                  <InputGroup
                    type='text'
                    label='Signed By'
                    placeholder='Signed By'
                    value={values.signed_by}
                    onChange={handleChange('signed_by')}
                    readOnly={isReadOnly}
                    required={false}
                  />
                </div>
                <div className='col-6'>
                  <InputGroup
                    type='text'
                    label='Position'
                    placeholder='Position'
                    value={values.position}
                    onChange={handleChange('position')}
                    readOnly={isReadOnly || Boolean(errors?.signed_by)}
                    required={false}
                  />
                </div>
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='text'
                  label='Remarks'
                  placeholder='Remarks'
                  isValid={!Boolean(errors?.remarks)}
                  errorMessage={touched?.remarks ? errors?.remarks?.toString() : ''}
                  value={values.remarks}
                  onChange={handleChange('remarks')}
                  onBlur={handleBlur('remarks')}
                  readOnly={isReadOnly}
                  required={false}
                />
              </div>
              <div className='col-12'>
                <label className='form-label'>Upload CV</label>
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
              </div>
            </div>
            {isReadOnly ? (
              <div className='card-footer d-flex justify-content-end py-6 px-9'>
                <Link to='/master-data/outlet/partnership-contract/list'>
                  <a href='#' className='btn btn-light'>
                    {isReadOnly ? 'Back' : 'Cancel'}
                  </a>
                </Link>
              </div>
            ) : (
              <div className='card-footer d-flex justify-content-end py-6 px-9'>
                <Link to='/master-data/outlet/partnership-contract/list'>
                  <a href='#' className='btn btn-light me-5'>
                    {isReadOnly ? 'Back' : 'Cancel'}
                  </a>
                </Link>
                <button type='submit' className='btn btn-primary' disabled={!isValid}>
                  Save
                </button>
              </div>
            )}
          </form>
        </div>
      </KTCard>
    </>
  )
}

export {PartnershipContractFormPage}
