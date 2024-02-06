import { isNotEmpty, KTIcon, QUERIES } from '@/_metronic/helpers'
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
import { createVoucher, getVoucherById, updateVoucher } from '../../core/_requests'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { initialVoucherHistory } from '../../core/_models'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import clsx from 'clsx'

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

const optionsVoucherType = [
  { value: 'Discount', label: 'Discount' },
  { value: 'Buy X Get X', label: 'Buy X Get X' },
  { value: 'Complimentary', label: 'Complimentary' },
]

const optionsVoucherCategory = [
  { value: 'Category 1', label: 'Category 1' },
  { value: 'Category 2', label: 'Category 2' },
  { value: 'Category 3', label: 'Category 3' },
]

type DatePickerProps = {
  start: moment.Moment
  end: moment.Moment
}

const VoucherForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const [files, setFiles] = useState([])

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const [state, setState] = useState<DatePickerProps>({
    start: moment().subtract(5, 'days'),
    end: moment(),
  })
  const daterangepickerButtonClass = 'bg-body btn-color-gray-700 btn-active-color-primary'

  const handleCallback = (start: moment.Moment, end: moment.Moment) => {
    setState({start, end})
  }
  const {start, end} = state
  const label = start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')

  const { data: response } = useQuery(
    `${QUERIES.CUSTOMER_LIST}-customer-${id}`,
    () => {
      return getVoucherById(id)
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
        createVoucher(values)
          .then((data) => {
            navigate('/sales-marketing/customer/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateVoucher(id, values)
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
                <div className='col-6 mb-10'>
                    <label className='required form-label'>Voucher Type</label>
                    <DropdownSelect
                      options={optionsVoucherType}
                      placeholder='Voucher Type'
                      // isValid={!Boolean(errors?.membership_level)}
                      // errorMessage={errors?.membership_level}
                      // isDisabled={isReadOnly}
                      // value={values.membership_level ? { label: values.membership_level, value: values.membership_level } : null}
                      // onChange={(e: any) => setValues({ ...values, membership_level: e.label })}
                    />
                  </div>
                <div className='col-6 mb-10'>
                    <label className='required form-label'>Voucher Category</label>
                    <DropdownSelect
                      options={optionsVoucherCategory}
                      isMulti
                      placeholder='Voucher Category'
                      // isValid={!Boolean(errors?.membership_level)}
                      // errorMessage={errors?.membership_level}
                      // isDisabled={isReadOnly}
                      // value={values.membership_level ? { label: values.membership_level, value: values.membership_level } : null}
                      // onChange={(e: any) => setValues({ ...values, membership_level: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Name'
                      isValid={!Boolean(errors?.full_name)}
                      errorMessage={errors?.full_name}
                      value={values.full_name}
                      onChange={handleChange('full_name')}
                      onBlur={handleBlur('full_name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                  <label className='form-label fs-6 fw-bold'>Periode</label>
              <DateRangePicker
                initialSettings={{
                  startDate: new Date(),
                  endDate: new Date(),
                  ranges: {
                    Today: [moment().toDate(), moment().toDate()],
                    Yesterday: [
                      moment().subtract(1, 'days').toDate(),
                      moment().subtract(1, 'days').toDate(),
                    ],
                    'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                    'Last 30 Days': [moment().subtract(29, 'days').toDate(), moment().toDate()],
                    'This Month': [
                      moment().startOf('month').toDate(),
                      moment().endOf('month').toDate(),
                    ],
                    'Last Month': [
                      moment().subtract(1, 'month').startOf('month').toDate(),
                      moment().subtract(1, 'month').endOf('month').toDate(),
                    ],
                  },
                }}
                onCallback={handleCallback}
              >
                <div
                  data-kt-daterangepicker='true'
                  data-kt-daterangepicker-opens='left'
                  className={clsx(
                    'btn btn-sm fw-bold  d-flex align-items-center px-4',
                    daterangepickerButtonClass
                  )}
                >
                  <div className='text-gray-600 fw-bold'>{label}</div>
                  <KTIcon iconName='calendar-8' className='fs-1 ms-2 me-0' />
                </div>
              </DateRangePicker>
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup 
                    type='number'
                    label='Quota' 
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup label='Status' />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputTextAreaGroup
                      label='Description'
                      required={false}
                      disabled={isReadOnly}
                    // value={values.remarks}
                    // onChange={(e: any) => setValues({ ...values, remarks: e.target.value })}
                    />
                  </div>

                </div>
              </div>
            </div>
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

export { VoucherForm }
