import { isNotEmpty, KTCard, KTIcon, KTSVG, QUERIES, toAbsoluteUrl } from '@/_metronic/helpers'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useFormik } from 'formik'
import { useCallback, useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createEmployee, getEmployeeById, updateEmployee } from '../../core/_requests'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import moment from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { initialFilterJob } from '@/app/core/master-data/job/_models'
import { getJobDropdown } from '@/app/core/master-data/job/_requests'
import { useDropzone } from 'react-dropzone'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'

const contractEmployeeScheme = Yup.object().shape({
  employee_guid: Yup.string().required('Nama tidak boleh kosong'),
  outlet_guid: Yup.string().required('Outlet tidak boleh kosong'),
  contract_type: Yup.string().required('Contract type tidak boleh kosong'),
  department: Yup.string().required('Department tidak boleh kosong'),
  job_title: Yup.string().required('Job title tidak boleh kosong'),
  job_level: Yup.string().required('Job level tidak boleh kosong'),
  join_date: Yup.string().required('Join date tidak boleh kosong'),
  start_of_contract: Yup.string().required('Start of contract tidak boleh kosong'),
  end_of_contract: Yup.string().required('End of contract tidak boleh kosong'),
  contract_status: Yup.string().required('Contract status tidak boleh kosong'),
  basic_salary: Yup.string().required('Basic Salary tidak boleh kosong'),
  // allowances: Yup.string().required('Allowances tidak boleh kosong'),
  // company: Yup.string().required('Company tidak boleh kosong'),
})

const contractEmployeeInitialValue = {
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

const optionsGender = [
  { value: 'laki-laki', label: 'Laki-laki' },
  { value: 'perempuan', label: 'Perempuan' },
]

const optionsMaritalStatus = [
  { value: 'Belum kawin', label: 'Belum kawin' },
  { value: 'Kawin', label: 'Kawin' },
  { value: 'Cerai hidup', label: 'Cerai hidup' },
  { value: 'Cerai mati', label: 'Cerai mati' },
]

const EmployeeForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [genders] = useState(optionsGender)
  const [maritalStatus] = useState(optionsMaritalStatus)
  const [files, setFiles] = useState([])

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)


  const { data: response } = useQuery(
    `${QUERIES.CONTRACT_EMPLOYEE_LIST}-employee-${id}`,
    () => {
      return getEmployeeById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadOutlet = async (inputValue: any) => {
    try {
      const requestBody = initialFilterOutlet;
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 50;
      const data = await getOutletDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const loadBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData;
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Group'
      const data = await getMasterDataDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const loadSubBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData;
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Brand'
      const data = await getMasterDataDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const loadJobs = async (inputValue: any) => {
    try {
      const requestBody = initialFilterJob;
      requestBody!.filter!.set_job_title = inputValue !== ''
      requestBody!.filter!.job_title = inputValue
      const data = await getJobDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.job_title,
        job_level: item.level,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: contractEmployeeScheme,
    initialValues: contractEmployeeInitialValue,
    onSubmit: (values) => {
      // if (!id) {
      //   createEmployee(values)
      //     .then((data) => {
      //       navigate('/master-data/product/category/list')
      //     })
      //     .catch((err) => console.error(err))
      //   return
      // }

      // updateEmployee(id, values)
      //   .then((data) => {
      //     navigate('/master-data/product/category/list')
      //   })
      //   .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      // setValues({
      //   employee_guid: data?.employee_guid || '',
      //   outlet_guid: data?.outlet_guid || '',
      //   contract_type: data?.contract_type || '',
      //   department: data?.employee_data?.department_id || '',
      //   job_title: data?.job_title || '',
      //   job_level: data?.job_level || '',
      //   join_date: data?.join_date || '',
      //   start_of_contract: data?.start_of_contract || '',
      //   end_of_contract: data?.end_of_contract || '',
      //   contract_status: data?.contract_status || '',
      //   file_upload: data?.file_upload || [],
      //   basic_salary: data?.basic_salary! || 0,
      //   allowances: data?.allowances || '',
      //   company: data?.company || ''
      // })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  const onDrop = useCallback((acceptedFiles) => {
    processFile(acceptedFiles)
  }, [])

  const { getInputProps } = useDropzone({ onDrop })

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

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column gap-7 gap-lg-10 w-100 w-lg-300px mb-7 me-lg-10'>
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Thumbnail</h2>
            </div>
          </div>
          <div className='card-body text-center pt-0'>
            <style
              dangerouslySetInnerHTML={{
                __html:
                  ".image-input-placeholder { background-image: url('assets/media/svg/files/blank-image.svg'); } [data-bs-theme=\"dark\"] .image-input-placeholder { background-image: url('assets/media/svg/files/blank-image-dark.svg'); }",
              }}
            />
            <div
              className='image-input image-input-empty image-input-outline image-input-placeholder mb-3'
              data-kt-image-input='true'
            >
              <div className='image-input-wrapper w-150px h-150px' />
              <label
                className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                data-kt-image-input-action='change'
                data-bs-toggle='tooltip'
                title='Change avatar'
              >
                <i className='ki-duotone ki-pencil fs-7'>
                  <span className='path1' />
                  <span className='path2' />
                </i>
                <input type='file' name='avatar' accept='.png, .jpg, .jpeg' disabled={isReadOnly} />
                <input type='hidden' name='avatar_remove' disabled={isReadOnly} />
              </label>
              <span
                className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                data-kt-image-input-action='cancel'
                data-bs-toggle='tooltip'
                title='Cancel avatar'
              >
                <i className='ki-duotone ki-cross fs-2'>
                  <span className='path1' />
                  <span className='path2' />
                </i>
              </span>
              <span
                className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                data-kt-image-input-action='remove'
                data-bs-toggle='tooltip'
                title='Remove avatar'
              >
                <i className='ki-duotone ki-cross fs-2'>
                  <span className='path1' />
                  <span className='path2' />
                </i>
              </span>
            </div>
            <div className='text-muted fs-7'>
              Set the category thumbnail image. Only *.png, *.jpg and *.jpeg image files are
              accepted
            </div>
          </div>
        </div>
      </div>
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
                <DropdownAsyncSelect
                  loadOptions={loadOutlet}
                  placeholder='Select Outlet'
                  isDisabled={isReadOnly}
                // onChange={(e) => setEmployee(e)}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Brand</label>
                <DropdownAsyncSelect
                  loadOptions={loadBrand}
                  placeholder='Select Brand'
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Sub Brand</label>
                <DropdownAsyncSelect
                  loadOptions={loadSubBrand}
                  placeholder='Select Sub Brand'
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  label='Full Name'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  label='Nick Name'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Job Title</label>
                <DropdownAsyncSelect
                  loadOptions={loadJobs}
                  placeholder='Select Job Title'
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Date of Birth</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('DD/MM/yyyy'),
                  }}
                  onCallback={(join_date) => {
                    setValues({ ...values, join_date: moment(join_date).format('DD/MM/yyyy') })
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='join_date'
                      className='form-control w-100 pe-10'
                      placeholder={'Select Date of Birth'}
                      value={values.join_date}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Gender</label>
                <DropdownSelect
                  options={genders}
                  placeholder='Select Gender'
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  label='Phone Number'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Marital Status</label>
                <DropdownSelect
                  options={maritalStatus}
                  placeholder='Select Marital Status'
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  label='Email'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  label='Address (ID Card)'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputTextAreaGroup
                  label='Address (ID Card)'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  rows={4}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
              <InputTextAreaGroup
                  label='Address (Domicile)'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  rows={4}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='required form-label'>Join Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('DD/MM/yyyy'),
                  }}
                  onCallback={(start) => {
                    setValues({ ...values, start_of_contract: moment(start).format('DD/MM/yyyy') })
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='start_contract'
                      className='form-control w-100 pe-10'
                      placeholder={'Select Join Date'}
                      value={values.start_of_contract}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
            </div>
          </div>
        </div>
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Detail</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
            <div className='col-12 mb-10'>
            <InputGroup
                  label='Nomor Induk Karyawan (NIK)'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={false}
                />
            </div>
            <div className='col-12 mb-10'>
            <InputGroup
                  label='NPWP'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={false}
                />
            </div>
            <div className='col-6 mb-10'>
                <label className='form-label'>Bank</label>
                <DropdownAsyncSelect
                  loadOptions={loadBrand}
                  placeholder='Select Bank'
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='form-label'>Bank Account</label>
                <DropdownAsyncSelect
                  loadOptions={loadBrand}
                  placeholder='Select Bank Account'
                  isDisabled={isReadOnly}
                />
              </div>
            <div className='col-6 mb-10'>
            <InputGroup
                  label='Insurance Number'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={false}
                />
            </div>
            <div className='col-6 mb-10'>
            <InputGroup
                  label='BPJS Ketenagakerjaan'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={false}
                />
            </div>
            <div className='col-4 mb-10'>
                <label className='form-label'>Social Media</label>
                <DropdownSelect
                  options={genders}
                  placeholder='Select Social Media'
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-4 mb-10'>
            <InputGroup
                  label='Username'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={false}
                />
            </div>
              <div className='col-4 mb-10'>
            <InputGroup
                  label='Url'
                  isValid={!Boolean(errors?.basic_salary)}
                  errorMessage={errors?.basic_salary}
                  value={values.basic_salary}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  readOnly={isReadOnly}
                  required={false}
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

export { EmployeeForm }
