import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import ReactQuill from 'react-quill'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createContractEmployee, getContractEmployeeById, updateContractEmployee } from '../../core/_requests'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import moment from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'

const categoryScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  code_category: Yup.string().required('Kode tidak boleh kosong'),
  image_thumbnail_url: Yup.string().nullable().default(''),
  description: Yup.string().nullable().default(''),
})

const categoryInitialValue = {
  employee_guid: '',
  outlet_guid: '',
  contract_type: '',
  department: '',
  job_title: '',
  job_level: '',
  join_date: '',
  start_of_contract: '',
  end_of_contract: '',
  contract_status: '',
  file_upload: [],
  basic_salary: 0,
  allowances: '',
  company: ''
}

const optionsOutlet = [
  { value: 'outlet_1', label: 'Outlet 1' },
  { value: 'outlet_2', label: 'Outlet 2' },
  { value: 'outlet_3', label: 'Outlet 3' },
]

const optionsContractType = [
  { value: 'outlet_1', label: 'Contract Type 1' },
  { value: 'outlet_2', label: 'Contract Type 2' },
  { value: 'outlet_3', label: 'Contract Type 3' },
]

const optionsDepartment = [
  { value: 'outlet_1', label: 'Department 1' },
  { value: 'outlet_2', label: 'Department 2' },
  { value: 'outlet_3', label: 'Department 3' },
]

const optionsJobTitle = [
  { value: 'outlet_1', label: 'Job Title 1' },
  { value: 'outlet_2', label: 'Job Title 2' },
  { value: 'outlet_3', label: 'Job Title 3' },
]

const ContractEmployeeForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [outlets, setOutlets] = useState(optionsOutlet)
  const [contractsType, setContractsType] = useState(optionsContractType)
  const [departments, setDepartments] = useState(optionsDepartment)
  const [jobs, setJobs] = useState(optionsJobTitle)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const { data: response } = useQuery(
    `${QUERIES.CONTRACT_EMPLOYEE_LIST}-employee-${id}`,
    () => {
      return getContractEmployeeById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: categoryScheme,
    initialValues: categoryInitialValue,
    onSubmit: (values) => {
      if (!id) {
        createContractEmployee(values)
          .then((data) => {
            navigate('/master-data/product/category/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateContractEmployee(id, values)
        .then((data) => {
          navigate('/master-data/product/category/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        employee_guid: data?.employee_guid || '',
        outlet_guid: data?.outlet_guid || '',
        contract_type: data?.contract_type || '',
        department: data?.employee_data?.department_id || '',
        job_title: data?.job_title || '',
        job_level: data?.job_level || '',
        join_date: data?.join_date || '',
        start_of_contract: data?.start_of_contract || '',
        end_of_contract: data?.end_of_contract || '',
        contract_status: data?.contract_status || '',
        file_upload: data?.file_upload || [],
        basic_salary: data?.basic_salary! || 0,
        allowances: data?.allowances || '',
        company: data?.company || ''
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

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
              <div className='col-12 mb-10'>
                <label className='required form-label'>Outlet</label>
                <DropdownSelect
                  options={outlets}
                  placeholder='Select Outlet'
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Contract Type</label>
                <DropdownSelect
                  options={contractsType}
                  placeholder='Select Contract Type'
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Department</label>
                <DropdownSelect
                  options={departments}
                  placeholder='Select Department'
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Job Title</label>
                <DropdownSelect
                  options={jobs}
                  placeholder='Select Job Title'
                  isOptionDisabled={(opt) => false}
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Join Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/dd/yyyy'),
                  }}
                  onCallback={(start) => {
                    // setForm({...form, booking_date: start})
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='join_date'
                      className='form-control w-100 pe-10'
                      placeholder={'Select Join Date'}
                      // value={form.booking_date?.format('DD MMMM yyyy')}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Start of Contract</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/dd/yyyy'),
                  }}
                  onCallback={(start) => {
                    // setForm({...form, booking_date: start})
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='start_contract'
                      className='form-control w-100 pe-10'
                      placeholder={'Select Start of Contract'}
                      // value={form.booking_date?.format('MM/dd/yyyy')}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>End of Contract</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/dd/yyyy'),
                  }}
                  onCallback={(start) => {
                    // setForm({...form, booking_date: start})
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='start_contract'
                      className='form-control w-100 pe-10'
                      placeholder={'Select End of Contract'}
                      // value={form.booking_date?.format('DD MMMM yyyy')}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Basic Sallary'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
          </div>
        </div>
        {!isReadOnly && (
          <div className='d-flex justify-content-end'>
            <Link to='/master-data/product/category/list'>
              <a href='#' className='btn btn-light me-5'>
                Cancel
              </a>
            </Link>
            <button className='btn btn-primary'>Save Changes</button>
          </div>
        )}
      </div>
    </form>
  )
}

export { ContractEmployeeForm }
