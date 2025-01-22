import { isNotEmpty, KTCard, KTIcon, KTSVG, QUERIES } from '@/_metronic/helpers'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { DropdownAsyncSelectBody } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelectBody'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { initialFilterJob } from '@/app/core/master-data/job/_models'
import { getJobDropdown } from '@/app/core/master-data/job/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { mediaUpload } from '@/app/core/media/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import clsx from 'clsx'
import { FormikProvider, useFormik } from 'formik'
import moment from 'moment'
import { useCallback, useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap'
import { useDropzone } from 'react-dropzone'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { createEmployee, getEmployeeById, updateEmployee } from '../../core/_requests'
import { CvSection } from './CvSection'
import { DropdownOutlet } from './DropdownOutlet'
import { EmployeeFormSocmed } from './EmployeeFormSocmed'

const employeeScheme = Yup.object().shape({
  fullname: Yup.string().required('Fullname tidak boleh kosong'),
  nickname: Yup.string().required('Nickname tidak boleh kosong'),
  date_of_birth: Yup.string().required('Date of birth tidak boleh kosong'),
  gender: Yup.string().required('Gender tidak boleh kosong'), // Look at the api commons
  marital_status: Yup.string().required('Marital status tidak boleh kosong'), // Look at the api commons
  education: Yup.string().required('Education tidak boleh kosong'), // Look at the api commons
  phone_number: Yup.string().required('Phone number tidak boleh kosong'),
  join_date: Yup.string().required('Join date tidak boleh kosong'),
  // url_profile_picture: Yup.string().required('Profile picture tidak boleh kosong'),
  job_id: Yup.string().required('Job title tidak boleh kosong'),
  // department_id: Yup.string().required('Department tidak boleh kosong'),
  outlet_id: Yup.string().required('Outlet tidak boleh kosong'),
  sub_brand_id: Yup.string().required('Sub brand tidak boleh kosong'),
  brand_id: Yup.string().required('Brand tidak boleh kosong'),
  email: Yup.string().email().required('Email tidak boleh kosong'),
})

const employeeInitialValue = {
  guid: '',
  fullname: '',
  nickname: '',
  date_of_birth: moment().format('MM-DD-yyyy'),
  gender: '', // Look at the api commons
  address_id_card: '',
  address_domicile: '',
  marital_status: '', // Look at the api commons
  education: '', // Look at the api commons
  email: '',
  phone_number: '',
  id_card: '',
  npwp: '',
  join_date: moment().format('MM-DD-yyyy'),
  nik: '',
  bank_name: '',
  bank_account: '',
  insurance_number: '',
  insurance_institution: '',
  bpjs_ketenagakerjaan: '',
  url_profile_picture: '',
  about_me: '',
  skills: [''],
  interests: '',
  expertise: '',
  cv_file_url: '',
  url_social_media: [
    {
      url: '',
      platform: '',
      usernames: '',
    },
  ],
  job_id: '',
  job_name: '',
  department_id: '',
  department_name: '',
  outlet_id: '',
  outlet_name: '',
  sub_brand_id: '',
  sub_brand_name: '',
  brand_id: '',
  brand_name: '',
}

const optionsGender = [
  {value: 'laki-laki', label: 'Laki-laki'},
  {value: 'perempuan', label: 'Perempuan'},
]

const optionsMaritalStatus = [
  {value: 'Belum kawin', label: 'Belum kawin'},
  {value: 'Kawin', label: 'Kawin'},
  {value: 'Cerai hidup', label: 'Cerai hidup'},
  {value: 'Cerai mati', label: 'Cerai mati'},
]

const optionsEducations = [
  {value: 'SD', label: 'SD'},
  {value: 'SMP', label: 'SMP'},
  {value: 'SMA', label: 'SMA'},
  {value: 'Diploman', label: 'Diploman'},
  {value: 'Sarjana', label: 'Sarjana'},
  {value: 'Magister', label: 'Magister'},
  {value: 'Doctor', label: 'Doctor'},
]

const optionsBank = [
  {value: 'Bank Mandiri', label: 'Bank Mandiri'},
  {value: 'Bank Negara Indonesia (BNI)', label: 'Bank Negara Indonesia (BNI)'},
  {value: 'Bank Central Asia (BCA)', label: 'Bank Central Asia (BCA)'},
  {value: 'Bank Rakyat Indonesia (BRI)', label: 'Bank Rakyat Indonesia (BRI)'},
  {value: 'Bank Tabungan Negara (BTN)', label: 'Bank Tabungan Negara (BTN)'},
  {value: 'CIMB Niaga', label: 'CIMB Niaga'},
  {value: 'Bank Danamon', label: 'Bank Danamon'},
  {value: 'Bank Permata', label: 'Bank Permata'},
  {value: 'Bank Panin', label: 'Bank Panin'},
  {value: 'Bank Mega', label: 'Bank Mega'},
  {value: 'Bank OCBC NISP', label: 'Bank OCBC NISP'},
  {value: 'Bank Maybank Indonesia', label: 'Bank Maybank Indonesia'},
  {value: 'Bank BTPN', label: 'Bank BTPN'},
  {value: 'Bank Bukopin', label: 'Bank Bukopin'},
  {value: 'Bank Syariah Mandiri', label: 'Bank Syariah Mandiri'},
  {value: 'Bank Victoria International', label: 'Bank Victoria International'},
  {value: 'Bank Mestika Dharma', label: 'Bank Mestika Dharma'},
  {value: 'Bank Sinarmas', label: 'Bank Sinarmas'},
  {value: 'Bank Jatim', label: 'Bank Jatim'},
  {value: 'Bank DKI', label: 'Bank DKI'},
  {value: 'Bank Kaltimtara', label: 'Bank Kaltimtara'},
  {value: 'Bank Lampung', label: 'Bank Lampung'},
  {value: 'Bank Sulselbar', label: 'Bank Sulselbar'},
  {value: 'Bank Kalteng', label: 'Bank Kalteng'},
  {value: 'Bank Papua', label: 'Bank Papua'},
  {value: 'Bank BJB', label: 'Bank BJB'},
  {value: 'Bank Sumsel Babel', label: 'Bank Sumsel Babel'},
  {value: 'Bank Jateng', label: 'Bank Jateng'},
  {value: 'Bank Kalbar', label: 'Bank Kalbar'},
  {value: 'Bank Kalsel', label: 'Bank Kalsel'},
  {value: 'Bank DIY', label: 'Bank DIY'},
  {value: 'Bank Kaltara', label: 'Bank Kaltara'},
  {value: 'Bank SulutGo', label: 'Bank SulutGo'},
  {value: 'Bank Sultra', label: 'Bank Sultra'},
  {value: 'Bank NTB', label: 'Bank NTB'},
  {value: 'Bank NTT', label: 'Bank NTT'},
  {value: 'Bank Maluku Malut', label: 'Bank Maluku Malut'},
  {value: 'Bank Aceh', label: 'Bank Aceh'},
  {value: 'Bank Nagari', label: 'Bank Nagari'},
  {value: 'Bank Jambi', label: 'Bank Jambi'},
  {value: 'Bank Bengkulu', label: 'Bank Bengkulu'},
  {value: 'Bank Lampung', label: 'Bank Lampung'},
  {value: 'Bank Papua Barat', label: 'Bank Papua Barat'},
  {value: 'Bank Sulawesi Tenggara', label: 'Bank Sulawesi Tenggara'},
  {value: 'Bank Kaltara', label: 'Bank Kaltara'},
  {value: 'Bank Daerah Bali', label: 'Bank Daerah Bali'},
  {value: 'Bank Bengkalis', label: 'Bank Bengkalis'},
  {value: 'Bank Jago', label: 'Bank Jago'},
]

const EmployeeForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [genders] = useState(optionsGender)
  const [maritalStatus] = useState(optionsMaritalStatus)
  const [educations] = useState(optionsEducations)
  const [banks] = useState(optionsBank)
  const [files, setFiles] = useState([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const {data: response} = useQuery(
    `${QUERIES.EMPLOYEE_LIST}-employee-${id}`,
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
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10000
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

  const loadBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Brand'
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

  const loadSubBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Sub Brand'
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
        job_level: item.level,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const [selectedFile, setSelectedFile] = useState<any>()

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedFile({file, preview: e?.target?.result})
      }
      reader.readAsDataURL(file)
    } else {
      setSelectedFile(null)
    }
  }

  const formik = useFormik({
    validationSchema: employeeScheme,
    initialValues: employeeInitialValue,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      setSubmitting(true)
      if (selectedFile) {
        try {
          const preview = selectedFile.file
          const data = await mediaUpload(preview)
          values.url_profile_picture = data.data.url!
        } catch (error) {
          console.log(error)
        }
      }

      if (values.url_social_media?.length) {
        let isSocmedValid = true
        values.url_social_media?.forEach((x) => {
          if (!x.platform || !x.url || !x.usernames) {
            isSocmedValid = false
          }
        })

        if (!isSocmedValid) {
          values.url_social_media = []
        }
      }

      if (!id) {
        createEmployee(values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/human-resources/employee/list')
              return
            }

            toast.error(data?.response?.message_en)
          })
          .catch((err) => console.error(err))
          .finally(() => {
            setSubmitting(false)
          })
        return
      }

      updateEmployee(id, values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/human-resources/employee/list')
            return
          }

          toast.error(data?.response?.message_en)
        })
        .catch((err) => console.error(err))
        .finally(() => {
          setSubmitting(false)
        })
    },
  })

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    setFieldValue,
    isSubmitting,
    setSubmitting,
    touched,
  } = formik

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setSelectedOutlet({label: data?.outlet?.outlet_name, value: data?.outlet?.outlet_id})
      setValues({
        guid: data?.guid || '',
        fullname: data?.fullname || '',
        nickname: data?.nickname || '',
        date_of_birth: data?.date_of_birth || '',
        gender: data?.gender || '', // Look at the api commons
        address_id_card: data?.address_id_card || '',
        address_domicile: data?.address_domicile || '',
        marital_status: data?.marital_status || '', // Look at the api commons
        education: data?.education || '', // Look at the api commons
        email: data?.email || '',
        phone_number: data?.phone_number || '',
        id_card: data?.id_card || '',
        npwp: data?.npwp || '',
        join_date: data?.job?.join_date || '',
        nik: data?.job?.nik || '',
        bank_name: data?.bank_name || '',
        bank_account: data?.bank_account || '',
        insurance_number: data?.insurance_number || '',
        insurance_institution: data?.insurance_institution || '',
        bpjs_ketenagakerjaan: data?.bpjs_ketenagakerjaan || '',
        url_profile_picture: data?.url_profile_picture || '',
        about_me: data?.about_me || '',
        skills: data?.skills ?? [],
        interests: data?.interests || '',
        expertise: data?.expertise || '',
        cv_file_url: data?.cv_file_url || '',
        url_social_media: data?.url_social_media || [],
        job_id: data?.job?.job_id || '',
        job_name: data?.job?.job_name || '',
        department_id: data?.job?.department_id || '',
        department_name: data?.job?.department_name || '',
        outlet_id: data?.outlet?.outlet_id || '',
        outlet_name: data?.outlet?.outlet_name || '',
        sub_brand_id: data?.outlet?.sub_brand_id || '',
        sub_brand_name: data?.outlet?.sub_brand_name || '',
        brand_id: data?.outlet?.brand_id || '',
        brand_name: data?.outlet?.brand_name || '',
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
    setFieldValue('cv_file_url', arrFiles?.[0])
  }

  return (
    <FormikProvider value={formik}>
      <div className='row'>
        {values.guid && (
          <div className='col-12 mb-8'>
            <KTCard className='py-4 pt-9 ps-9 pe-9'>
              <div className='d-flex flex-wrap flex-sm-nowrap'>
                <div className='me-7 mb-4'>
                  <div
                    className='image-input image-input-empty image-input-outline image-input-placeholder mb-3'
                    data-kt-image-input='true'
                  >
                    {(selectedFile || values.url_profile_picture) && (
                      <div>
                        <img
                          src={selectedFile?.preview ?? values.url_profile_picture}
                          alt='Preview'
                          className=' w-150px h-150px object-fit-cover'
                        />
                      </div>
                    )}
                    {!isReadOnly && (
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
                        <input
                          type='file'
                          name='avatar'
                          accept='.jpg, .png, .jpeg'
                          disabled={isReadOnly}
                          onChange={handleFileChange}
                        />
                        <input type='hidden' name='avatar_remove' disabled={isReadOnly} />
                      </label>
                    )}
                  </div>
                  {/* <div className='symbol symbol-100px symbol-lg-160px symbol-fixed position-relative'>
                <img src={values.url_profile_picture} alt={values.fullname} />
              </div> */}
                </div>
                <div className='flex-grow-1'>
                  <div className='d-flex justify-content-between align-items-start flex-wrap mb-2'>
                    <div className='d-flex flex-column'>
                      <div className='d-flex align-items-center mb-2'>
                        <a
                          href='#'
                          className='text-gray-800 text-hover-primary fs-2 fw-bolder me-1'
                        >
                          {values.fullname}
                        </a>
                        <a
                          href='#'
                          className='btn btn-sm btn-light-success fw-bolder ms-2 fs-8 py-1 px-3'
                        >
                          {values.job_name}
                        </a>
                      </div>
                      <div className='d-flex flex-wrap fw-bold fs-6 mb-4 pe-2'>
                        <a
                          href='#'
                          className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'
                        >
                          <i className='ki-duotone ki-geolocation fs-4 me-1'>
                            <span className='path1' />
                            <span className='path2' />
                            <span className='path3' />
                          </i>
                          {values.brand_name}
                        </a>
                        <a
                          href='#'
                          className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'
                        >
                          <i className='ki-duotone ki-geolocation fs-4 me-1'>
                            <span className='path1' />
                            <span className='path2' />
                          </i>
                          {values.sub_brand_name}
                        </a>
                        <a
                          href='#'
                          className='d-flex align-items-center text-gray-400 text-hover-primary mb-2'
                        >
                          <i className='ki-duotone ki-geolocation fs-4 me-1'>
                            <span className='path1' />
                            <span className='path2' />
                          </i>
                          {values.department_name}
                        </a>
                      </div>
                    </div>
                    <div className='d-flex my-0'>
                      <a
                        href='/human-resources/employee/list'
                        className='btn btn-active-icon-primary btn-active-text-primary'
                      >
                        <span className='svg-icon svg-icon-1'>
                          <KTSVG
                            path='/media/icons/duotune/arrows/arr002.svg'
                            className='svg-icon-muted svg-icon-1hx me-3'
                          />
                        </span>
                        Back
                      </a>
                    </div>
                  </div>
                  <div className='d-flex flex-wrap flex-stack'>
                    {/* <div className='d-flex flex-column flex-grow-1 pe-8'>
                      <div className='d-flex flex-wrap'>
                        <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                          <div className='d-flex align-items-center'>
                            <i className='ki-duotone ki-arrow-up fs-3 text-success me-2'>
                              <span className='path1' />
                              <span className='path2' />
                            </i>
                            <div className='fs-2 fw-bolder'>Rp. 2.700.000</div>
                          </div>
                          <div className='fw-bold fs-6 text-gray-400'>Total Sales</div>
                        </div>
                        <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                          <div className='d-flex align-items-center'>
                            <i className='ki-duotone ki-arrow-up fs-3 text-success me-2'>
                              <span className='path1' />
                              <span className='path2' />
                            </i>
                            <div className='fs-2 fw-bolder'>78</div>
                          </div>
                          <div className='fw-bold fs-6 text-gray-400'>Total Product</div>
                        </div>
                      </div>
                    </div> */}
                    {/* <div className='d-flex align-items-center w-200px w-sm-300px flex-column mt-3'>
                  <div className='d-flex justify-content-between w-100 mt-auto mb-2'>
                    <span className='fw-bold fs-6 text-gray-400'>Profile Compleation</span>
                    <span className='fw-bolder fs-6'>100%</span>
                  </div>
                  <div className='h-5px mx-3 w-100 bg-light mb-3'>
                    <div
                      className='bg-success rounded h-5px'
                      role='progressbar'
                      style={{ width: '100%' }}
                    />
                  </div>
                </div> */}
                  </div>
                </div>
              </div>
            </KTCard>
          </div>
        )}
        <div className='col-12'>
          <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
            {!id && (
              <div className='d-flex flex-column gap-7 gap-lg-10 w-100 w-lg-300px mb-7 me-lg-10'>
                <div className='card card-flush py-4'>
                  <div className='card-header'>
                    <div className='card-title'>
                      <h2>Profile Picture</h2>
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
                      <div className='image-input-wrapper w-150px h-150px'>
                        {(selectedFile || values.url_profile_picture) && (
                          <div>
                            <img
                              src={selectedFile?.preview ?? values.url_profile_picture}
                              alt='Preview'
                              className=' w-150px h-150px object-fit-cover'
                            />
                          </div>
                        )}
                      </div>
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
                        <input
                          type='file'
                          name='avatar'
                          accept='.jpg, .png, .jpeg'
                          disabled={isReadOnly}
                          onChange={handleFileChange}
                        />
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
            )}
            <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
              <div className='card card-flush py-4'>
                <div className='card-header'>
                  <div className='card-title'>
                    <h2>General</h2>
                  </div>
                </div>
                <div className='card-body pt-0'>
                  <div className='row'>
                    <div className='col-4 mb-10'>
                      <label className='required form-label'>Brand</label>
                      <DropdownAsyncSelectBody
                        loadOptions={loadBrand}
                        placeholder='Select Brand'
                        isValid={!Boolean(errors?.brand_id)}
                        errorMessage={errors?.brand_id}
                        isDisabled={isReadOnly}
                        value={
                          values.brand_id
                            ? {label: values.brand_name, value: values.brand_id}
                            : null
                        }
                        onChange={(e: any) =>
                          setValues({...values, brand_name: e.label, brand_id: e.value})
                        }
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <label className='required form-label'>Sub Brand</label>
                      <DropdownAsyncSelectBody
                        loadOptions={loadSubBrand}
                        placeholder='Select Sub Brand'
                        isValid={!Boolean(errors?.sub_brand_id)}
                        errorMessage={!isReadOnly ? errors?.sub_brand_id : undefined}
                        isDisabled={isReadOnly}
                        value={
                          values.sub_brand_id
                            ? {label: values.sub_brand_name, value: values.sub_brand_id}
                            : null
                        }
                        onChange={(e: any) =>
                          setValues({...values, sub_brand_name: e.label, sub_brand_id: e.value})
                        }
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <DropdownOutlet
                        label='Outlet'
                        currentValue={selectedOutlet}
                        onValueChange={(newValue) => {
                          setSelectedOutlet(newValue)
                          setValues({
                            ...values,
                            outlet_name: newValue && newValue.label,
                            outlet_id: newValue && newValue.value,
                          })
                        }}
                        onBlur={handleBlur('outlet_id')}
                        errorMessage={touched?.outlet_id ? errors?.outlet_id?.toString() : ''}
                        isValid={!Boolean(errors.outlet_id)}
                        isDisabled={isReadOnly}
                      />
                    </div>
                    <div className='col-8 mb-10'>
                      <InputGroup
                        label='Full Name'
                        isValid={!Boolean(errors?.fullname)}
                        errorMessage={errors?.fullname}
                        value={values.fullname}
                        onChange={handleChange('fullname')}
                        onBlur={handleBlur('fullname')}
                        disabled={isReadOnly}
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <InputGroup
                        label='Nick Name'
                        isValid={!Boolean(errors?.nickname)}
                        errorMessage={errors?.nickname}
                        value={values.nickname}
                        onChange={handleChange('nickname')}
                        onBlur={handleBlur('nickname')}
                        disabled={isReadOnly}
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <label className='required form-label'>Join Date</label>

                      <div className='d-flex align-items-center position-relative w-100'>
                        <SingleDatePicker
                          startDate={moment().format('MM/DD/yyyy')}
                          onCallback={(start) => {
                            setFieldValue('join_date', moment(start).format('yyyy-MM-DD'))
                          }}
                          placeholder='Select Join Date'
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
                    </div>
                    <div className='col-4 mb-10'>
                      <label className='required form-label'>Job Title</label>
                      <DropdownAsyncSelectBody
                        loadOptions={loadJobs}
                        placeholder='Select Job Title'
                        isValid={!Boolean(errors?.job_id)}
                        errorMessage={errors?.job_id}
                        isDisabled={isReadOnly}
                        value={
                          values.job_id ? {label: values.job_name, value: values.job_id} : null
                        }
                        onChange={(e: any) =>
                          setValues({...values, job_name: e.label, job_id: e.value})
                        }
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <label className='required form-label'>Education</label>
                      <DropdownSelect
                        options={educations}
                        placeholder='Select Education'
                        isValid={!Boolean(errors?.education)}
                        errorMessage={errors?.education}
                        isDisabled={isReadOnly}
                        value={
                          values.education
                            ? {label: values.education, value: values.education}
                            : null
                        }
                        onChange={(e: any) => setValues({...values, education: e.label})}
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <label className='required form-label'>Gender</label>
                      <DropdownSelect
                        options={genders}
                        placeholder='Select Gender'
                        isValid={!Boolean(errors?.gender)}
                        errorMessage={errors?.gender}
                        isDisabled={isReadOnly}
                        value={values.gender ? {label: values.gender, value: values.gender} : null}
                        onChange={(e: any) => setValues({...values, gender: e.label})}
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <label className='required form-label'>Date of Birth</label>

                      <div className='d-flex align-items-center position-relative w-100'>
                        <SingleDatePicker
                          startDate={moment().format('MM/DD/yyyy')}
                          onCallback={(date_of_birth) => {
                            setFieldValue(
                              'date_of_birth',
                              moment(date_of_birth).format('yyyy-MM-DD')
                            )
                          }}
                          placeholder='Select Date of Birth'
                          disabled={isReadOnly}
                          customInput={
                            <div className='position-relative w-100'>
                              <span
                                className={clsx('form-control w-100 pe-10', {
                                  'bg-disabled': isReadOnly,
                                })}
                                style={{zIndex: 1}}
                              >
                                {values.date_of_birth
                                  ? moment(values.date_of_birth).format('DD MMMM yyyy')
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
                    </div>
                    <div className='col-4 mb-10'>
                      <label className='required form-label'>Marital Status</label>
                      <DropdownSelect
                        options={maritalStatus}
                        placeholder='Select Marital Status'
                        isValid={!Boolean(errors?.marital_status)}
                        errorMessage={errors?.marital_status}
                        isDisabled={isReadOnly}
                        value={
                          values.marital_status
                            ? {label: values.marital_status, value: values.marital_status}
                            : null
                        }
                        onChange={(e: any) => setValues({...values, marital_status: e.label})}
                      />
                    </div>
                    <div className='col-6 mb-10'>
                      <InputGroup
                        label='Phone Number'
                        isValid={!Boolean(errors?.phone_number)}
                        errorMessage={errors?.phone_number}
                        value={values.phone_number}
                        onChange={handleChange('phone_number')}
                        onBlur={handleBlur('phone_number')}
                        disabled={isReadOnly}
                      />
                    </div>
                    <div className='col-6 mb-10'>
                      <InputGroup
                        label='Email'
                        value={values.email}
                        onChange={handleChange('email')}
                        onBlur={handleBlur('email')}
                        disabled={isReadOnly}
                        required={true}
                      />
                    </div>
                    <div className='col-6 mb-10'>
                      <InputTextAreaGroup
                        label='Address (ID Card)'
                        value={values.address_id_card}
                        onChange={handleChange('address_id_card')}
                        onBlur={handleBlur('address_id_card')}
                        disabled={isReadOnly}
                        rows={4}
                        required={false}
                      />
                    </div>
                    <div className='col-6 mb-10'>
                      <InputTextAreaGroup
                        label='Address (Domicile)'
                        value={values.address_domicile}
                        onChange={handleChange('address_domicile')}
                        onBlur={handleBlur('address_domicile')}
                        disabled={isReadOnly}
                        rows={4}
                        required={false}
                      />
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
                    <div className='col-4 mb-10'>
                      <InputGroup
                        label='ID Card (KTP)'
                        isValid={!Boolean(errors?.id_card)}
                        errorMessage={errors?.id_card}
                        value={values.id_card}
                        onChange={handleChange('id_card')}
                        onBlur={handleBlur('id_card')}
                        disabled={isReadOnly}
                        required={false}
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <InputGroup
                        label='Nomor Induk Karyawan (NIK)'
                        isValid={!Boolean(errors?.nik)}
                        errorMessage={errors?.nik}
                        value={values.nik}
                        onChange={handleChange('nik')}
                        onBlur={handleBlur('nik')}
                        disabled={isReadOnly}
                        required={false}
                      />
                    </div>
                    <div className='col-4 mb-10'>
                      <InputGroup
                        label='NPWP'
                        isValid={!Boolean(errors?.npwp)}
                        errorMessage={errors?.npwp}
                        value={values.npwp}
                        onChange={handleChange('npwp')}
                        onBlur={handleBlur('npwp')}
                        disabled={isReadOnly}
                        required={false}
                      />
                    </div>
                    <div className='col-6 mb-10'>
                      <label className='form-label'>Bank</label>
                      <DropdownSelect
                        options={banks}
                        placeholder='Select Bank'
                        isDisabled={isReadOnly}
                        value={
                          values.bank_name
                            ? {label: values.bank_name, value: values.bank_name}
                            : null
                        }
                        onChange={(e: any) => setValues({...values, bank_name: e.label})}
                      />
                    </div>
                    <div className='col-6 mb-10'>
                      <InputGroup
                        label='Bank Account'
                        isValid={!Boolean(errors?.bank_account)}
                        errorMessage={errors?.bank_account}
                        value={values.bank_account}
                        onChange={handleChange('bank_account')}
                        onBlur={handleBlur('bank_account')}
                        disabled={isReadOnly}
                        required={false}
                      />
                    </div>
                    <div className='col-6 mb-10'>
                      <InputGroup
                        label='Insurance Number'
                        isValid={!Boolean(errors?.insurance_number)}
                        errorMessage={errors?.insurance_number}
                        value={values.insurance_number}
                        onChange={handleChange('insurance_number')}
                        onBlur={handleBlur('insurance_number')}
                        disabled={isReadOnly}
                        required={false}
                      />
                    </div>
                    <div className='col-6 mb-10'>
                      <InputGroup
                        label='BPJS Ketenagakerjaan'
                        isValid={!Boolean(errors?.bpjs_ketenagakerjaan)}
                        errorMessage={errors?.bpjs_ketenagakerjaan}
                        value={values.bpjs_ketenagakerjaan}
                        onChange={handleChange('bpjs_ketenagakerjaan')}
                        onBlur={handleBlur('bpjs_ketenagakerjaan')}
                        disabled={isReadOnly}
                        required={false}
                      />
                    </div>
                    {values.guid && (
                      <EmployeeFormSocmed
                        readOnly={isReadOnly}
                        currents={values.url_social_media}
                        onChange={(value: any) => {
                          setValues({...values, url_social_media: value})
                        }}
                      />
                    )}
                    {!values.guid && (
                      <EmployeeFormSocmed
                        readOnly={isReadOnly}
                        currents={[]}
                        onChange={(value: any) => {
                          setValues({...values, url_social_media: value})
                        }}
                      />
                    )}
                    <div className='col-6 mb-10'>
                      <label className='form-label'>CV</label>

                      <div className='pt-0'>
                        <div className='fv-row mb-2 position-relative'>
                          <input
                            {...getInputProps()}
                            className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                            style={{display: 'block'}}
                            disabled={isReadOnly}
                          />
                          <div className='dropzone' id='kt_ecommerce_add_product_media'>
                            {files?.length === 0 && !Boolean(values?.cv_file_url) && (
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
                              {Boolean(values?.cv_file_url) && files.length === 0 && (
                                <CvSection cv_file_url={values?.cv_file_url} />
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

                                            if (response?.response?.data) {
                                              setFieldValue(
                                                'cv_file_url',
                                                response?.response?.data?.cv_file_url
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
              </div>
              {!isReadOnly && (
                <div className='d-flex justify-content-end'>
                  <Link to='/human-resources/employee/list'>
                    <a href='#' className='btn btn-light me-5'>
                      Cancel
                    </a>
                  </Link>
                  <button className='btn btn-primary' type='submit' disabled={isSubmitting}>
                    {isSubmitting ? (
                      <Spinner animation='border' color='white' size='sm' />
                    ) : (
                      'Save Changes'
                    )}
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </FormikProvider>
  )
}

export { EmployeeForm }

