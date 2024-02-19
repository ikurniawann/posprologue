import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { initialFilterCity } from '@/app/core/commons/city/_models'
import { getCity } from '@/app/core/commons/city/_requests'
import { initialFilterProvince } from '@/app/core/commons/province/_models'
import { getProvince } from '@/app/core/commons/province/_requests'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { mediaUpload } from '@/app/core/media/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { useFormik } from 'formik'
import moment from 'moment'
import { useCallback, useEffect, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { useDropzone } from 'react-dropzone'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createCustomer, getCustomerById, updateCustomer } from '../../core/_requests'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { initialCustomerHistory } from '../../core/_models'

const customerScheme = Yup.object().shape({
  outlet_guid: Yup.string().required('Outlet tidak boleh kosong'),
  full_name: Yup.string().required('Fullname tidak boleh kosong'),
  gender: Yup.string().required('Gender tidak boleh kosong'),
})

const customerInitialValue = {
  outlet_guid: '',
  outlet_name: '',
  customer_type_guid: '62574c19-c2aa-41c7-886d-83264aed70cf',
  // customer_type_guid: '1',
  full_name: '',
  phone_number: '',
  email: '',
  profile_picture: '',
  date_of_birth: '',
  gender: '',
  main_address: '',
  additional_address: [
    {
      address: '',
    },
  ],
  province: '',
  city: '',
  membership_status: 'Non Active',
  membership_level: 'Gold',
  referal_code: 'EXAMPLE001',
  downline: 'jhon doe',
  point: 0,
}

const optionsGender = [
  { value: 'laki-laki', label: 'Laki-laki' },
  { value: 'perempuan', label: 'Perempuan' },
]

const optionsMembershipStatus = [
  { value: 'Regular Member', label: 'Regular Member' },
  { value: 'Exclusive Member', label: 'Exclusive Member' },
  { value: 'Non Active', label: 'Non Active' },
]

const optionsMembershipLevel = [
  { value: 'Silver', label: 'Silver' },
  { value: 'Gold', label: 'Gold' },
  { value: 'Platinum', label: 'Platinum' },
  { value: 'Diamond', label: 'Diamond' },
]

const CustomerForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [genders] = useState(optionsGender)
  const [files, setFiles] = useState([])

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const { data: response } = useQuery(
    `${QUERIES.CUSTOMER_LIST}-customer-${id}`,
    () => {
      return getCustomerById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadOutlet = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
        })) || []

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

  const loadOptionsOutlet: any = async (q, _, additional) => {
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadOutlet(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadProvince = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterProvince
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getProvince(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.provinsi_id,
          label: item.name,
        })) || []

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

  const loadOptionsProvince: any = async (q, _, additional) => {
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadProvince(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadCity = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterCity
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getCity(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.city_id,
          label: item.name,
        })) || []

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

  const loadOptionsCity: any = async (q, _, additional) => {
    const { page } = additional!
    const { options: responseOptions, hasMore } = await loadCity(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const [selectedFile, setSelectedFile] = useState<any>()

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedFile({ file, preview: e?.target?.result })
      }
      reader.readAsDataURL(file)
    } else {
      setSelectedFile(null)
    }
  }

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: customerScheme,
    initialValues: customerInitialValue,
    onSubmit: async (values) => {
      if (selectedFile) {
        try {
          const preview = selectedFile.file
          const data = await mediaUpload(preview)
          values.profile_picture = data.data.url!
        } catch (error) {
          console.log(error)
        }
      }

      if (!id) {
        createCustomer(values)
          .then((data) => {
            navigate('/sales-marketing/customer/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateCustomer(id, values)
        .then((data) => {
          navigate('/sales-marketing/customer/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        outlet_guid: data?.outlet_guid || '',
        outlet_name: data?.outlet_data?.name || '',
        customer_type_guid: data?.customer_type_guid || '1',
        full_name: data?.full_name || '',
        phone_number: data?.phone_number || '',
        email: data?.email || '',
        profile_picture: data?.profile_picture || '',
        date_of_birth: data?.date_of_birth || '',
        gender: data?.gender || '',
        main_address: data?.main_address || '',
        additional_address: data?.additional_address || [],
        province: data?.province || '',
        city: data?.city || '',
        membership_status: 'Non Active',
        membership_level: 'silver',
        referal_code: 'EXAMPLE001',
        downline: '',
        point: 0,
      })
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
    <div className='row'>
      <div className='col-12'>
        <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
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
                    {(selectedFile || values.profile_picture) && (
                      <div>
                        <img
                          src={selectedFile?.preview ?? values.profile_picture}
                          alt='Preview'
                          className=' w-150px h-150px'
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
                      accept='.png, .jpg, .jpeg'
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
          <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='card-title'>
                  <h2>General</h2>
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                  <div className='row col-12'>
                    <div className='col-6 mb-10'>
                      <label className='required form-label'>Outlet</label>
                      <DropdownSelectAsyncPaginate
                        loadOptions={loadOptionsOutlet}
                        placeholder='Select Outlet'
                        // isValid={!Boolean(errors?.outlet_guid)}
                        // errorMessage={errors?.outlet_guid}
                        isDisabled={isReadOnly}
                        value={
                          values.outlet_name
                            ? { label: values.outlet_name, value: values.outlet_guid }
                            : null
                        }
                        onChange={(e: any) =>
                          setValues({ ...values, outlet_guid: e.value, outlet_name: e.label })
                        }
                      />
                      {Boolean(errors?.outlet_guid) && (
                        <span className='text-danger mt-2'>{errors?.outlet_guid}</span>
                      )}
                    </div>
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Full Name'
                      isValid={!Boolean(errors?.full_name)}
                      errorMessage={errors?.full_name}
                      value={values.full_name}
                      onChange={handleChange('full_name')}
                      onBlur={handleBlur('full_name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Phone Number'
                      value={values.phone_number}
                      onChange={handleChange('phone_number')}
                      onBlur={handleBlur('phone_number')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div className='row col-12'>
                    <div className='col-6 mb-10'>
                      <InputGroup
                        label='Email'
                        value={values.email}
                        onChange={handleChange('email')}
                        onBlur={handleBlur('email')}
                        readOnly={isReadOnly}
                        required={false}
                      />
                    </div>
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Gender</label>
                    <DropdownSelect
                      options={genders}
                      placeholder='Select Gender'
                      isValid={!Boolean(errors?.gender)}
                      errorMessage={errors?.gender}
                      isDisabled={isReadOnly}
                      value={values.gender ? { label: values.gender, value: values.gender } : null}
                      onChange={(e: any) => setValues({ ...values, gender: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='form-label'>Date of Birth</label>
                    <DateRangePicker
                      initialSettings={{
                        singleDatePicker: true,
                        showDropdowns: true,
                        startDate: moment().format('MM/DD/yyyy'),
                      }}
                      onCallback={(date_of_birth) => {
                        setValues({
                          ...values,
                          date_of_birth: moment(date_of_birth).format('yyyy-MM-DD'),
                        })
                      }}
                    >
                      <div className='d-flex align-items-center position-relative w-100'>
                        <input
                          type='text'
                          id='date_of_birth'
                          className='form-control w-100 pe-10'
                          placeholder={'Select Date of Birth'}
                          value={values.date_of_birth}
                          readOnly
                        />
                        <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                      </div>
                    </DateRangePicker>
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='form-label'>Province</label>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsProvince}
                      placeholder='Select Province'
                      isDisabled={isReadOnly}
                      value={
                        values.province ? { label: values.province, value: values.province } : null
                      }
                      onChange={(e: any) => setValues({ ...values, province: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='form-label'>City</label>
                    <DropdownSelectAsyncPaginate
                      loadOptions={loadOptionsCity}
                      placeholder='Select City'
                      isDisabled={isReadOnly}
                      value={values.city ? { label: values.city, value: values.city } : null}
                      onChange={(e: any) => setValues({ ...values, city: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Membership Status</label>
                    <DropdownSelect
                      options={optionsMembershipStatus}
                      placeholder='Membership Status'
                      isValid={!Boolean(errors?.membership_status)}
                      errorMessage={errors?.membership_status}
                      isDisabled={isReadOnly}
                      value={values.membership_status ? { label: values.membership_status, value: values.membership_status } : null}
                      onChange={(e: any) => setValues({ ...values, membership_status: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Membership Level</label>
                    <DropdownSelect
                      options={optionsMembershipLevel}
                      placeholder='Membership Level'
                      isValid={!Boolean(errors?.membership_level)}
                      errorMessage={errors?.membership_level}
                      isDisabled={isReadOnly}
                      value={values.membership_level ? { label: values.membership_level, value: values.membership_level } : null}
                      onChange={(e: any) => setValues({ ...values, membership_level: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Referral Code'
                      value={values.referal_code}
                      onChange={handleChange('referal_code')}
                      onBlur={handleBlur('referal_code')}
                      readOnly
                      required={false}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Downline'
                      value={values.downline}
                      onChange={handleChange('downline')}
                      onBlur={handleBlur('downline')}
                      readOnly
                      required={false}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Point'
                      value={values.point}
                      onChange={handleChange('point')}
                      onBlur={handleBlur('point')}
                      readOnly
                      required={false}
                    />
                  </div>
                </div>
              </div>
            </div>
            {enabledQuery && <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='card-title'>
                  <h2>Membership History</h2>
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='table-responsive'>
                  <table
                    id='kt_table_history'
                    className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                  >
                    <thead>
                      <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                        <th>No</th>
                        <th>Tanggal Daftar</th>
                        <th>Tanggal Berakhir</th>
                        <th>Membership Status</th>
                        <th>Billing Information</th>
                      </tr>
                    </thead>
                    <tbody className='text-dark mb-1 fs-6'>
                      {
                        initialCustomerHistory.map((item, index) => (
                          <tr>
                            <td>{index + 1}</td>
                            <td>{item.tanggal_daftar}</td>
                            <td>{item.tanggal_berakhir}</td>
                            <td>{item.membership_status}</td>
                            <td>{item.billing_information}</td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>}
            {!isReadOnly && (
              <div className='d-flex justify-content-end'>
                <Link to='/sales-marketing/customer/list'>
                  <a href='#' className='btn btn-light me-5'>
                    Cancel
                  </a>
                </Link>
                <button className='btn btn-primary' type='submit'>
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export { CustomerForm }
