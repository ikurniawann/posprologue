import {Toggle} from '@/_metronic/partials/content/toggle/Toggle'
import {initialFilterPartnerOrganization} from '@/app/modules/outlet/core/_models'
import {getPartnerOrganizations} from '@/app/modules/outlet/core/_requests'
import {useFormik} from 'formik'
import moment from 'moment'
import {useCallback, useEffect, useRef, useState} from 'react'
import {useDropzone} from 'react-dropzone'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {KTCard, isNotEmpty} from '../../../../../_metronic/helpers'
import {useDetailResponse} from '../core/DetailResponseProvider'
import {useUserManagementForm} from '../core/UserManagementFormProvider'
import {DropdownBrand} from './DropdownBrand'
import {DropdownJob} from './DropdownJob'

const userManagementScheme = Yup.object().shape({
  brand: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Brand tidak boleh kosong')
    .default(null),
  job_title: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Job Title tidak boleh kosong')
    .default([]),
})

type UserManagementInitialValue = {
  brand: any
  job_title: any
}

const userManagementInitialValue: UserManagementInitialValue = {
  brand: null,
  job_title: null,
}

const UserManagementFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [partnerOrganizationList, setPartnerOrganizationList] = useState<any>([])
  const [files, setFiles] = useState([])
  const {
    updateUserManagementFormValid,
    updateUserManagementFormValue,
    userManagementFormValue,
    userManagementFormValid,
  } = useUserManagementForm()
  const {data, refetch} = useDetailResponse()

  const startDateRef = useRef<any>()
  const endDateRef = useRef<any>()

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
    validationSchema: userManagementScheme,
    initialValues: userManagementFormValue || userManagementInitialValue,
    validateOnMount: false,
    validateOnBlur: true,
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

        // createPartnershipContract(createRequestBody)
        //   .then((data) => {
        //     navigate('/master-data/outlet/partnership-contract/list')
        //   })
        //   .catch((err) => console.error(err))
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

      // updatePartnershipContract(id, updateRequestBody)
      //   .then((data) => {
      //     navigate('/master-data/outlet/partnership-contract/list')
      //   })
      //   .catch((err) => console.error(err))
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'partner_organization') {
      setFieldValue('partner_organization', value)
    }
  }

  console.log({values})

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
    updateUserManagementFormValid(isValid)
    updateUserManagementFormValue(values)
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
      <form className='form' onSubmit={handleSubmit}>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-body'>
            <div className='row'>
              <div className='col-6'>
                <label className='required form-label'>Brand</label>
                <DropdownBrand
                  currentValue={values.brand || null}
                  onBlur={handleBlur('brand')}
                  isDisabled={isReadOnly}
                  onValueChange={(newValue) => {
                    if (newValue) {
                      setFieldValue('brand', newValue)
                      // setFieldValue('sub_brand', null)
                      // updateStateBrand({
                      //   value: newValue.value,
                      //   ...updateStateBrand,
                      // })
                    } else {
                      setFieldValue('brand', null)
                      // setFieldValue('sub_brand', null)
                      // updateStateBrand({
                      //   value: '',
                      //   ...updateStateBrand,
                      // })
                    }
                  }}
                />
                {!Boolean(values.brand) && touched?.brand && (
                  <span className='text-danger mt-2'>{errors?.brand?.toString()}</span>
                )}
              </div>
              <div className='col-6'>
                <label className='required form-label'>Job Title</label>
                <DropdownJob
                  currentValue={values.job_title || null}
                  onBlur={handleBlur('job_title')}
                  isDisabled={isReadOnly}
                  onValueChange={(newValue) => {
                    if (newValue) {
                      setFieldValue('job_title', newValue)
                      // setFieldValue('sub_brand', null)
                      // updateStateBrand({
                      //   value: newValue.value,
                      //   ...updateStateBrand,
                      // })
                    } else {
                      setFieldValue('job_title', null)
                      // setFieldValue('sub_brand', null)
                      // updateStateBrand({
                      //   value: '',
                      //   ...updateStateBrand,
                      // })
                    }
                  }}
                />
                {!Boolean(values.job_title) && touched?.job_title && (
                  <span className='text-danger mt-2'>{errors?.job_title?.toString()}</span>
                )}
              </div>
            </div>
          </div>
        </KTCard>

        <KTCard className='py-4 shadow-wit-2 mt-10'>
          <div className='card-header border-0'>
            <div className='card-title m-0'>
              <h3 className='fw-bolder m-0'>Human Resources</h3>
            </div>
          </div>
          <div id='kt_detail_information'>
            <div className='card-body border-top p-9'>
              <div className='d-flex flex-wrap align-items-center gap-5 w-100'>
                <div style={{flex: '1'}}>
                  <label className='form-label'>Employee</label>
                </div>
                <div className='row'>
                  <div className='col-auto'>
                    <Toggle name='Has Access' id='has_access_employee' />
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Create' id='create_employee' />
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Update' id='update_employee' />
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Delete' id='delete_employee' />
                  </div>
                </div>
              </div>
            </div>
            <div className='card-body border-top p-9'>
              <div className='d-flex flex-wrap align-items-center gap-5 w-100'>
                <div style={{flex: '1'}}>
                  <label className='form-label'>Contract Employee</label>
                </div>
                <div className='row'>
                  <div className='col-auto'>
                    <Toggle name='Has Access'id='has_access_contract_employee' />
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Create' id='create_contract_employee'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Update' id='update_contract_employee'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Delete' id='delete_contract_employee'/>
                  </div>
                </div>
              </div>
            </div>
            <div className='card-body border-top p-9'>
              <div className='d-flex flex-wrap align-items-center gap-5 w-100'>
                <div style={{flex: '1'}}>
                  <label className='form-label'>Attendance</label>
                </div>
                <div className='row'>
                  <div className='col-auto'>
                    <Toggle name='Has Access' id='has_access_attendance'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Create' id='create_attendance'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Update' id='update_attendance'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Delete' id='delete_attendance'/>
                  </div>
                </div>
              </div>
            </div>
            <div className='card-body border-top p-9'>
              <div className='d-flex flex-wrap align-items-center gap-5 w-100'>
                <div style={{flex: '1'}}>
                  <label className='form-label'>Perbantuan Therapist</label>
                </div>
                <div className='row'>
                  <div className='col-auto'>
                    <Toggle name='Has Access' id='has_access_perbantuan_therapist'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Create' id='create_perbantuan_therapist'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Update' id='update_perbantuan_therapist'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Delete' id='delete_perbantuan_therapist'/>
                  </div>
                </div>
              </div>
            </div>
            <div className='card-body border-top p-9'>
              <div className='d-flex flex-wrap align-items-center gap-5 w-100'>
                <div style={{flex: '1'}}>
                  <label className='form-label'>Mapping Outlet PIC</label>
                </div>
                <div className='row'>
                  <div className='col-auto'>
                    <Toggle name='Has Access' id='has_access_mapping_outlet_pic'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Create'id='create_mapping_outlet_pic' />
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Update' id='update_mapping_outlet_pic'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Delete' id='delete_mapping_outlet_pic'/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </KTCard>

        <KTCard className='py-4 shadow-wit-2 mt-10'>
          <div className='card-header border-0'>
            <div className='card-title m-0'>
              <h3 className='fw-bolder m-0'>User Management</h3>
            </div>
          </div>
          <div id='kt_detail_information'>
            <div className='card-body border-top p-9'>
              <div className='d-flex flex-wrap align-items-center gap-5 w-100'>
                <div style={{flex: '1'}}>
                  <label className='form-label'>User Management</label>
                </div>
                <div className='row'>
                  <div className='col-auto'>
                    <Toggle name='Has Access' id='has_access_user_management'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Create' id='create_user_management'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Update' id='update_user_management'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Delete' id='delete_user_management'/>
                  </div>
                </div>
              </div>
            </div>
            <div className='card-body border-top p-9'>
              <div className='d-flex flex-wrap align-items-center gap-5 w-100'>
                <div style={{flex: '1'}}>
                  <label className='form-label'>Approval Configuration</label>
                </div>
                <div className='row'>
                  <div className='col-auto'>
                    <Toggle name='Has Access' id='has_access_approval_configuration'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Create' id='create_approval_configuration'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Update' id='update_approval_configuration'/>
                  </div>
                  <div className='col-auto'>
                    <Toggle name='Delete' id='delete_approval_configuration'/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </KTCard>

        <KTCard className='py-4 shadow-wit-2 mt-10'>
          {isReadOnly ? (
            <div className='d-flex justify-content-end py-6 px-9'>
              <Link to='/user-management/user-management/list'>
                <a href='#' className='btn btn-light'>
                  {isReadOnly ? 'Back' : 'Cancel'}
                </a>
              </Link>
            </div>
          ) : (
            <div className='d-flex justify-content-end py-6 px-9'>
              <Link to='/user-management/user-management/list'>
                <a href='#' className='btn btn-light me-5'>
                  {isReadOnly ? 'Back' : 'Cancel'}
                </a>
              </Link>
              <button type='submit' className='btn btn-primary' disabled={!isValid}>
                Save
              </button>
            </div>
          )}
        </KTCard>
      </form>
    </>
  )
}

export {UserManagementFormPage}
