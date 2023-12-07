import {isNotEmpty, KTIcon, QUERIES} from '@/_metronic/helpers'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useFormik} from 'formik'
import {useCallback, useEffect, useState} from 'react'
import {QueryClient, useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {
  createContractEmployee,
  getContractEmployeeById,
  updateContractEmployee,
} from '../../core/_requests'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import moment from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {initialFilterMasterData} from '@/app/core/master-data/_models'
import {initialFilterJob} from '@/app/core/master-data/job/_models'
import {getJobDropdown} from '@/app/core/master-data/job/_requests'
import {useDropzone} from 'react-dropzone'
import {useAuth} from '@/app/modules/auth'
import {getUserByToken} from '@/app/modules/auth/core/_requests'
import {getEmployeeDropdown} from '@/app/core/employee/_requests'
import {initialFilter} from '../../../employee/core/_models'
import {formatRupiah, removeDots} from '@/app/utils'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import clsx from 'clsx'
import {initialFilterExpiringTwoMonth} from '../../core/_models'
import {mediaUpload} from '@/app/core/media/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {useSwal} from '@/app/core/SwalProvider'

const contractEmployeeScheme = Yup.object().shape({
  employee_guid: Yup.string().required('Employee tidak boleh kosong'),
  outlet_guid: Yup.string().required('Outlet tidak boleh kosong'),
  contract_type: Yup.string().required('Contract type tidak boleh kosong'),
  department: Yup.string().required('Department tidak boleh kosong'),
  job_title: Yup.string().required('Job title tidak boleh kosong'),
  join_date: Yup.string().required('Join date tidak boleh kosong'),
  start_of_contract: Yup.string().required('Start of contract tidak boleh kosong'),
  end_of_contract: Yup.string().required('End of contract tidak boleh kosong'),
  contract_status: Yup.string().required('Contract status tidak boleh kosong'),
  basic_salary: Yup.string().required('Basic Salary tidak boleh kosong'),
})

const contractEmployeeInitialValue = {
  employee_guid: '',
  employee_name: '',
  outlet_guid: '',
  outlet_name: '',
  contract_type: '',
  department: '',
  department_name: '',
  job_title: '',
  job_level: '',
  join_date: moment().format('yyyy-MM-DD'),
  start_of_contract: moment().format('yyyy-MM-DD'),
  end_of_contract: moment().format('yyyy-MM-DD'),
  contract_status: '',
  file_upload: [],
  basic_salary: '',
  allowances: [],
  company: '',
}

const optionsContractType = [
  {value: 'pkwt', label: 'PKWTT'},
  {value: 'pkwtt', label: 'PKWT'},
  {value: 'daily_worker', label: 'Daily Worker'},
  {value: 'outsourcing', label: 'Outsourcing'},
  {value: 'consultant', label: 'Consultant'},
]

const optionsContractStatus = [
  {value: 'Contract', label: 'Contract'},
  {value: 'Promotion', label: 'Promotion'},
  {value: 'Demotion', label: 'Demotion'},
]

const ContractEmployeeForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [contractsType] = useState(optionsContractType)
  const [contractsStatus] = useState(optionsContractStatus)
  const [files, setFiles] = useState([])
  const {currentUser, token} = useAuth()
  const {swal} = useSwal()

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const {data: response} = useQuery(
    `${QUERIES.CONTRACT_EMPLOYEE_LIST}-employee-${id}`,
    () => {
      return getContractEmployeeById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadEmployee = async (inputValue: any) => {
    try {
      const requestBody = initialFilter
      requestBody!.filter!.set_fullname = inputValue !== ''
      requestBody!.filter!.fullname = inputValue
      requestBody!.limit = 50
      const data = await getEmployeeDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.fullname,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadDepartment = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Department'
      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadJobs = async (inputValue: any) => {
    try {
      const requestBody = initialFilterJob
      requestBody!.filter!.set_job_title = inputValue !== ''
      requestBody!.filter!.job_title = inputValue
      const data = await getJobDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.job_title,
        job_level: 'Job 1',
        // job_level: item?.level?.guid,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const queryClient = new QueryClient()

  const {handleChange, handleBlur, values, errors, handleSubmit, setFieldValue, setValues} =
    useFormik({
      validationSchema: contractEmployeeScheme,
      initialValues: contractEmployeeInitialValue,
      validateOnBlur: false,
      validateOnChange: false,
      onSubmit: async (values) => {
        values.basic_salary = removeDots(values.basic_salary)
        if (!id) {
          createContractEmployee(values)
            .then((data) => {
              queryClient.invalidateQueries([
                `${QUERIES.CONTRACT_EMPLOYEE_LIST}-${JSON.stringify(
                  initialFilterExpiringTwoMonth
                )}`,
              ])
              navigate('/human-resources/contract-employee/list')
            })
            .catch((err) => console.error(err))
          return
        }

        updateContractEmployee(id, values)
          .then((data) => {
            queryClient.invalidateQueries([
              `${QUERIES.CONTRACT_EMPLOYEE_LIST}-${JSON.stringify(initialFilterExpiringTwoMonth)}`,
            ])
            navigate('/human-resources/contract-employee/list')
          })
          .catch((err) => console.error(err))
      },
    })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        employee_guid: data?.employee_guid || '',
        employee_name: data?.employee_data?.fullname || '',
        outlet_guid: data?.outlet_guid || '',
        outlet_name: data?.outlet_data?.name || '',
        contract_type: data?.contract_type || '',
        department: data?.department || '',
        department_name: data?.department || '',
        job_title: data?.job_title || '',
        job_level: data?.job_level || '',
        join_date: data?.join_date || '',
        start_of_contract: data?.start_of_contract || '',
        end_of_contract: data?.end_of_contract || '',
        contract_status: data?.contract_status || '',
        file_upload: data?.file_upload || [],
        basic_salary: formatRupiah(data?.basic_salary || 0),
        allowances: data?.allowances || [],
        company: data?.company || '',
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length) {
      processFile(acceptedFiles)
    }
  }, [])

  const {getInputProps} = useDropzone({onDrop})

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
    setFieldValue('file_upload', arrFiles)
  }

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Employee</label>
                <DropdownAsyncSelect
                  loadOptions={loadEmployee}
                  placeholder='Select Employee'
                  isValid={!Boolean(errors?.employee_guid)}
                  errorMessage={errors?.employee_guid}
                  isDisabled={isReadOnly}
                  value={
                    values.employee_guid
                      ? {label: values.employee_name, value: values.employee_guid}
                      : null
                  }
                  onChange={(e: any) =>
                    setValues({...values, employee_name: e.label, employee_guid: e.value})
                  }
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Outlet</label>
                <DropdownAsyncSelect
                  loadOptions={loadOutlet}
                  placeholder='Select Outlet'
                  isValid={!Boolean(errors?.outlet_guid)}
                  errorMessage={errors?.outlet_guid}
                  isDisabled={isReadOnly}
                  value={
                    values.outlet_guid
                      ? {label: values.outlet_name, value: values.outlet_guid}
                      : null
                  }
                  onChange={(e: any) =>
                    setValues({...values, outlet_name: e.label, outlet_guid: e.value})
                  }
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Contract Type</label>
                <DropdownSelect
                  options={contractsType}
                  placeholder='Select Contract Type'
                  isValid={!Boolean(errors?.contract_type)}
                  errorMessage={errors?.contract_type}
                  isDisabled={isReadOnly}
                  value={
                    values.contract_type
                      ? {label: values.contract_type, value: values.contract_type}
                      : null
                  }
                  onChange={(e: any) => setValues({...values, contract_type: e.label})}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Contract Status</label>
                <DropdownSelect
                  options={contractsStatus}
                  placeholder='Select Contract Status'
                  isValid={!Boolean(errors?.contract_status)}
                  errorMessage={errors?.contract_status}
                  isDisabled={isReadOnly}
                  value={
                    values.contract_status
                      ? {label: values.contract_status, value: values.contract_status}
                      : null
                  }
                  onChange={(e: any) => setValues({...values, contract_status: e.label})}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Department</label>
                <DropdownAsyncSelect
                  loadOptions={loadDepartment}
                  placeholder='Select Department'
                  isValid={!Boolean(errors?.department)}
                  errorMessage={errors?.department}
                  isDisabled={isReadOnly}
                  value={
                    values.department
                      ? {label: values.department_name, value: values.department}
                      : null
                  }
                  onChange={(e: any) =>
                    setValues({...values, department: e.label, department_name: e.label})
                  }
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Job Title</label>
                <DropdownAsyncSelect
                  loadOptions={loadJobs}
                  placeholder='Select Job Title'
                  isValid={!Boolean(errors?.job_title)}
                  errorMessage={errors?.job_title}
                  isDisabled={isReadOnly}
                  value={
                    values.job_title ? {label: values.job_title, value: values.job_title} : null
                  }
                  onChange={(e: any) =>
                    setValues({...values, job_title: e.label, job_level: e.job_level})
                  }
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Join Date</label>
                <div className='d-flex align-items-center position-relative w-100'>
                  <SingleDatePicker
                    startDate={moment().format('MM/dd/yyyy')}
                    placeholder='Select Join Date'
                    onCallback={(start) => {
                      setFieldValue('join_date', moment(start).format('yyyy-MM-DD'))
                    }}
                    disabled={isReadOnly}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            'bg-disabled': isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.join_date
                            ? moment(values.join_date).format('DD MMMM yyyy')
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
                  <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                </div>
                {Boolean(errors.join_date) && (
                  <span className='text-danger mt-2'>{errors.join_date}</span>
                )}
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='text'
                  label='Basic Salary'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  // onChange={handleChange('basic_salary')}
                  onChange={(e) => {
                    let salary: any = e.target.value?.replaceAll('.', '')
                    if (salary?.length) {
                      try {
                        salary = parseInt(salary)
                        if (salary) {
                          salary = salary?.toString()
                        }
                      } catch (error) {
                        salary = '0'
                      }
                    }
                    setFieldValue('basic_salary', salary?.length ? formatRupiah(salary) : '')
                  }}
                  onBlur={handleBlur('basic_salary')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Start of Contract</label>
                <div className='d-flex align-items-center position-relative w-100'>
                  <SingleDatePicker
                    startDate={moment().format('MM/dd/yyyy')}
                    placeholder='Select Start of Contract'
                    onCallback={(start) => {
                      setFieldValue('start_of_contract', moment(start).format('yyyy-MM-DD'))
                    }}
                    disabled={isReadOnly}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            'bg-disabled': isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.start_of_contract
                            ? moment(values.start_of_contract).format('DD MMMM yyyy')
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
                  <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                </div>
                {Boolean(errors.start_of_contract) && (
                  <span className='text-danger mt-2'>{errors.start_of_contract}</span>
                )}
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>End of Contract</label>
                <div className='d-flex align-items-center position-relative w-100'>
                  <SingleDatePicker
                    startDate={moment().format('MM/dd/yyyy')}
                    placeholder='Select End of Contract'
                    onCallback={(start) => {
                      setFieldValue('end_of_contract', moment(start).format('yyyy-MM-DD'))
                    }}
                    disabled={isReadOnly}
                    customInput={
                      <div className='position-relative w-100'>
                        <span
                          className={clsx('form-control w-100 pe-10', {
                            'bg-disabled': isReadOnly,
                          })}
                          style={{zIndex: 1}}
                        >
                          {values.end_of_contract
                            ? moment(values.end_of_contract).format('DD MMMM yyyy')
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
                  <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                </div>
                {Boolean(errors.end_of_contract) && (
                  <span className='text-danger mt-2'>{errors.end_of_contract}</span>
                )}
              </div>
              <div className='col-12'>
                <div className='col-6 mb-10'>
                  <label className='form-label'>Media</label>
                  <div className='pt-0'>
                    <div className='fv-row mb-2 position-relative'>
                      <input
                        {...getInputProps()}
                        className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                        style={{display: 'block'}}
                        readOnly={isReadOnly}
                      />
                      <div className='dropzone' id='kt_ecommerce_add_product_media'>
                        {values?.file_upload?.length === 0 && (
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
                                Upload up to 10 files
                              </span>
                            </div>
                          </div>
                        )}
                        <div className='row'>
                          {values?.file_upload?.length > 0 &&
                            values?.file_upload?.map((file: string, index: number) => {
                              const isImage = !file?.endsWith('.pdf')
                              return (
                                <div className='col-3' key={`file-${index}`}>
                                  <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100'>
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
                                        title='Change avatar'
                                        type='button'
                                        onClick={() => {
                                          if (response?.response?.data) {
                                            swal
                                              ?.fire({
                                                html: 'Apakah anda yakin ingin menghapus file ini? Data yang sudah dihapus tidak bisa dikembalikan lagi.',
                                                icon: 'warning',
                                                buttonsStyling: false,
                                                confirmButtonText: 'Ya, hapus!',
                                                cancelButtonText: 'Tidak, batal',
                                                showCancelButton: true,
                                                customClass: {
                                                  confirmButton: 'btn fw-bold btn-danger',
                                                  cancelButton:
                                                    'btn fw-bold btn-active-light-primary',
                                                },
                                              })
                                              .then(async (value) => {
                                                if (value.isConfirmed) {
                                                  const copyFiles = [...values.file_upload]
                                                  setFieldValue(
                                                    'file_upload',
                                                    copyFiles.filter((_, i) => i !== index)
                                                  )

                                                  // if (response?.response?.data) {
                                                  //   setFieldValue(
                                                  //     'file_upload',
                                                  //     response?.response?.data?.file_upload
                                                  //   )
                                                  // }
                                                }
                                              })
                                          }
                                        }}
                                      >
                                        <KTIcon iconName='abstract-11' />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              )
                            })}
                        </div>
                      </div>
                    </div>
                    <div className='text-muted fs-7'>Set the product media gallery.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='d-flex justify-content-end'>
          <Link to='/human-resources/contract-employee/list'>
            <a href='#' className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </a>
          </Link>
          {!isReadOnly && <button className='btn btn-primary'>Save Changes</button>}
        </div>
      </div>
    </form>
  )
}

export {ContractEmployeeForm}
