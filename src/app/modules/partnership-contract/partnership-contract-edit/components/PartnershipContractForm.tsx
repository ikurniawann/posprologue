import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownAsyncSelectBody} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelectBody'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {mediaUpload} from '@/app/core/media/_requests'
import {initialFilterPartnerOrganization} from '@/app/modules/outlet/core/_models'
import {getPartnerOrganizations} from '@/app/modules/outlet/core/_requests'
import clsx from 'clsx'
import {useFormik} from 'formik'
import moment from 'moment'
import {useCallback, useEffect, useRef, useState} from 'react'
import {Spinner} from 'react-bootstrap'
import {useDropzone} from 'react-dropzone'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {KTCard, KTIcon, isNotEmpty} from '../../../../../_metronic/helpers'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {createPartnershipContract, updatePartnershipContract} from '../../core/_requests'
import {useOutletContractForm} from '../core/OutletContractFormProvider'
import {DropdownOutlet} from './DropdownOutlet'
import {DropdownSelectAsyncPaginateBody} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginateBody'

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
  file_upload: Yup.array().of(Yup.string()).nullable().default([]),
})

type PartnershipContractInitialValue = {
  outlet: any
  partner_organization: any
  start_date: any
  end_date: any
  share_profit_outlet: string
  share_profit_partner: string
  service_charge_outlet: string
  service_charge_partner: string
  signed_by: string
  position: string
  remarks: string
  file_upload?: string[]
}

const partnershipContractInitialValue: PartnershipContractInitialValue = {
  outlet: null,
  partner_organization: null,
  start_date: moment().format('yyyy-MM-DD'),
  end_date: moment().format('yyyy-MM-DD'),
  share_profit_outlet: '',
  share_profit_partner: '',
  service_charge_outlet: '',
  service_charge_partner: '',
  signed_by: '',
  position: '',
  remarks: '',
  file_upload: [],
}

const PartnershipContractFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [partnerOrganizationList, setPartnerOrganizationList] = useState<any>([])
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)
  const {
    updatePartnershipContractFormValid,
    updatePartnershipContractFormValue,
    partnershipContractFormValue,
    partnershipContractFormValid,
  } = useOutletContractForm()
  const {data, refetch} = useDetailResponse()

  const startDateRef = useRef<any>()
  const endDateRef = useRef<any>()
  const fileRef = useRef<any>([])

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length) {
      processFile(acceptedFiles)
    }
  }, [])

  const {getInputProps} = useDropzone({onDrop})

  const processFile = async (acceptedFiles) => {
    setUploadLoading(true)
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
    setUploadLoading(false)
    setFieldValue('file_upload', [...fileRef.current, ...arrFiles])
  }

  const loadPartnerOrganization = async (q: string, page: number) => {
    try {
      const requestBody = {
        ...initialFilterPartnerOrganization,
        filter: {
          ...initialFilterPartnerOrganization.filter,
          set_name: Boolean(q),
          name: q,
        },
        page,
        limit: 10,
      }
      const data = await getPartnerOrganizations(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
        })) || []
      // setPartnerOrganizationList(options)

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsPartnerOrganization: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadPartnerOrganization(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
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
      if (values.share_profit_outlet >= 0)
        values.share_profit_outlet = parseFloat(values.share_profit_outlet).toFixed(2)
      if (values.share_profit_partner >= 0)
        values.share_profit_partner = parseFloat(values.share_profit_partner).toFixed(2)
      if (values.service_charge_outlet >= 0)
        values.service_charge_outlet = parseFloat(values.service_charge_outlet).toFixed(2)
      if (values.service_charge_partner >= 0)
        values.service_charge_partner = parseFloat(values.service_charge_partner).toFixed(2)
    },
    onSubmit: (values) => {
      if (!id) {
        const createRequestBody = {
          outlet_guid: values.outlet.value,
          partner_organization_guid: values.partner_organization.value,
          start_date: moment(values.start_date).format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
          end_date: moment(values.end_date).format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
          share_profit_outlet: values.share_profit_outlet,
          share_profit_partner: values.share_profit_partner,
          service_charge_outlet: values.service_charge_outlet,
          service_charge_partner: values.service_charge_partner,
          signed_by: values.signed_by,
          remarks: values.remarks,
          file_upload: values?.file_upload,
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
        file_upload: values?.file_upload,
        additional: null,
      }

      updatePartnershipContract(id, updateRequestBody)
        .then((data) => {
          navigate('/master-data/outlet/partnership-contract/list')
        })
        .catch((err) => console.error(err))
    },
  })

  fileRef.current = values?.file_upload || []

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
        const momentStart = moment(data.start_date)
        const inputStartDate = new Date(momentStart.toLocaleString())
        startDateRef.current.setStartDate(inputStartDate)
        outputStartDateString = momentStart.format('yyyy-MM-DD[T]HH:mm:ss[Z]')
      }
      if (data.end_date) {
        const momentEnd = moment(data.end_date)
        const inputEndDate = new Date(momentEnd.toLocaleString())
        endDateRef.current.setStartDate(inputEndDate)
        outputEndDateString = momentEnd.format('yyyy-MM-DD[T]HH:mm:ss[Z]')
      }
      setValues({
        outlet: {
          value: data?.outlet_data?.guid,
          label: data?.outlet_data?.name,
        },
        partner_organization: {
          value: data?.partner_organization_data?.guid,
          label: data?.partner_organization_data?.name,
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
        file_upload: data?.file_upload || [],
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

  // useEffect(() => {
  //   loadPartnerOrganization()
  // }, [])

  useEffect(() => {
    updatePartnershipContractFormValid(isValid)
    updatePartnershipContractFormValue(values)
  }, [values, isValid])

  const getStartDate = () => {
    if (values.start_date) {
      console.log('start date')
    } else {
      console.log('now')
    }
    return values.start_date
      ? moment(values.start_date).format('MM/DD/yyyy')
      : moment().format('MM/DD/yyyy')
  }

  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div
          className='card-header border-0 cursor-pointer'
          role='button'
          data-bs-target='#kt_detail_information'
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
                  <DropdownSelectAsyncPaginateBody
                    loadOptions={loadOptionsPartnerOrganization}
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
                    // isValid={Boolean(values.partner_organization)}
                  />
                  {!Boolean(values.partner_organization) && touched?.partner_organization && (
                    <span className='text-danger mt-2'>
                      {errors?.partner_organization?.toString()}
                    </span>
                  )}
                </div>
                <div className='col-6'>
                  <label className='required form-label'>Start Date</label>
                  <SingleDatePicker
                    pickerRef={startDateRef}
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(start_date) => {
                      setFieldValue('start_date', moment(start_date).format('yyyy-MM-DD'))
                    }}
                    placeholder='Select start date'
                    disabled={isReadOnly}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            'bg-disabled': isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.start_date
                            ? moment(values.start_date).format('DD MMMM yyyy')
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
                  {!Boolean(values.start_date) && touched?.start_date && (
                    <span className='text-danger mt-2'>{errors?.start_date?.toString()}</span>
                  )}
                </div>
                <div className='col-6'>
                  <label className='required form-label'>End Date</label>
                  <SingleDatePicker
                    pickerRef={endDateRef}
                    startDate={moment().format('MM/DD/yyyy')}
                    onCallback={(start_date) => {
                      setFieldValue('end_date', moment(start_date).format('yyyy-MM-DD'))
                    }}
                    placeholder='Select end date'
                    disabled={isReadOnly}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            'bg-disabled': isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.end_date
                            ? moment(values.end_date).format('DD MMMM yyyy')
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
                    disabled={isReadOnly}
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
                    disabled={isReadOnly}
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
                    disabled={isReadOnly}
                  />
                </div>
                <div className='col-6'>
                  <InputGroup
                    type='number'
                    label='Partner Service Charge Sharing (%)'
                    placeholder='Partner Service Charge Sharing'
                    isValid={Boolean(values.service_charge_partner)}
                    errorMessage={
                      !Boolean(values.service_charge_partner) && touched?.service_charge_partner
                        ? errors?.service_charge_partner?.toString()
                        : ''
                    }
                    value={values.service_charge_partner}
                    onChange={handleChange('service_charge_partner')}
                    onBlur={handleBlur('service_charge_partner')}
                    disabled={isReadOnly}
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
                    disabled={isReadOnly}
                    required={false}
                  />
                </div>
                <div className='col-6'>
                  <InputGroup
                    type='text'
                    label='Remarks'
                    placeholder='Remarks'
                    isValid={!Boolean(errors?.remarks)}
                    errorMessage={touched?.remarks ? errors?.remarks?.toString() : ''}
                    value={values.remarks}
                    onChange={handleChange('remarks')}
                    onBlur={handleBlur('remarks')}
                    disabled={isReadOnly}
                    required={false}
                  />
                </div>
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
                    {(!Boolean(values?.file_upload) || values?.file_upload?.length === 0) && (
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
                    <div className='row'>
                      {values?.file_upload?.map((file, index) => {
                        const isImage = !file?.endsWith('.pdf')
                        return (
                          <div className='col-2' key={`file-${index}`}>
                            <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                              <a href={file} target='_blank'>
                                <div className='ratio ratio-1x1 w-100 border rounded overflow-hidden'>
                                  {isImage ? (
                                    <img src={file} className='object-fit-cover' />
                                  ) : (
                                    <div className='d-flex flex-row justify-content-center align-items-center cv-content'>
                                      <i className='bi bi-file-earmark-pdf pb-0' />
                                    </div>
                                  )}
                                </div>
                              </a>
                              {!isReadOnly && (
                                <button
                                  className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                  data-kt-image-input-action='change'
                                  data-bs-toggle='tooltip'
                                  title='Remove'
                                  onClick={() => {
                                    const copyFiles = [...fileRef.current]
                                    setFieldValue(
                                      'file_upload',
                                      copyFiles.filter((_, i) => i !== index)
                                    )
                                  }}
                                >
                                  <KTIcon iconName='abstract-11' />
                                </button>
                              )}
                            </div>
                          </div>
                        )
                      })}
                      {uploadLoading && (
                        <div className='col-2'>
                          <div className='ratio ratio-1x1 w-100'>
                            <div className='d-flex flex-row justify-content-center align-items-center'>
                              <Spinner size='sm' color='dark' animation='border' />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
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
                <button type='submit' className='btn btn-primary' disabled={uploadLoading}>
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
