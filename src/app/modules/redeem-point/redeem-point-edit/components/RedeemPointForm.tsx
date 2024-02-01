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
import { createRedeemPoint, getRedeemPointById, updateRedeemPoint } from '../../core/_requests'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { initialRedeemPointHistory } from '../../core/_models'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { DropdownRegion } from './DropdownRegion'
import { DropdownCity } from './DropdownCity'
import { DropdownOutlet } from './DropdownOutlet'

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

const RedeemPointForm = () => {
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
      return getRedeemPointById(id)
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
        createRedeemPoint(values)
          .then((data) => {
            navigate('/sales-marketing/customer/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateRedeemPoint(id, values)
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
                    <label className={`required form-label`}>Region</label>
                    <DropdownRegion
                      placeholder='All Region'
                      currentValue={null}
                      onValueChange={(newValue) => {
                        // setSelectedRegion(newValue)
                        // setFilterValue({
                        //   ...filterValue,
                        //   region_id_array: newValue,
                        //   set_region: Boolean(newValue),
                        // })
                      }}
                      isDisabled={isReadOnly}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <label className={`required form-label`}>City</label>
                    <DropdownCity
                      placeholder='All City'
                      currentValue={null}
                      onValueChange={(newValue) => {
                        // setSelectedRegion(newValue)
                        // setFilterValue({
                        //   ...filterValue,
                        //   region_id_array: newValue,
                        //   set_region: Boolean(newValue),
                        // })
                      }}
                      isDisabled={isReadOnly}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <label className={`required form-label`}>Outlet</label>
                    <DropdownOutlet
                      placeholder='All Outlet'
                      currentValue={null}
                      onValueChange={(newValue) => {
                        // setSelectedRegion(newValue)
                        // setFilterValue({
                        //   ...filterValue,
                        //   region_id_array: newValue,
                        //   set_region: Boolean(newValue),
                        // })
                      }}
                      isDisabled={isReadOnly}
                    />
                  </div>
                  <div className='col-4 mb-10'>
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
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Code'
                      required={false}
                      readOnly={isReadOnly} />
                  </div>
                  <div className='col-4 mb-10'>
                    <label className={`required form-label`}>Redeem Point Type</label>
                    <div className="radio-inline">
                      <label className="radio">
                        <input type="radio" name="radios3" />
                        <span>{' '}</span>
                        %
                      </label>
                      {'  '}
                      <label className="radio">
                        <input type="radio" name="radios3" />
                        <span>{' '}</span>
                        Money
                      </label>
                    </div>
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      type='number'
                      label='Redeem Point Amount'
                      isValid={!Boolean(errors?.full_name)}
                      errorMessage={errors?.full_name}
                      // value={values.full_name}
                      // onChange={handleChange('full_name')}
                      onBlur={handleBlur('full_name')}
                      readOnly={isReadOnly} />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      type='number'
                      label='Minimum Transaction'
                      isValid={!Boolean(errors?.full_name)}
                      errorMessage={errors?.full_name}
                      // value={values.full_name}
                      // onChange={handleChange('full_name')}
                      onBlur={handleBlur('full_name')}
                      readOnly={isReadOnly} />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      type='number'
                      label='Minimum Discount'
                      isValid={!Boolean(errors?.full_name)}
                      errorMessage={errors?.full_name}
                      // value={values.full_name}
                      // onChange={handleChange('full_name')}
                      onBlur={handleBlur('full_name')}
                      readOnly={isReadOnly} />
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

export { RedeemPointForm }
