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
import { Moment } from 'moment'
import moment from 'moment'
import { useCallback, useEffect, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { useDropzone } from 'react-dropzone'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createRewardPoint, getRewardPointById, updateRewardPoint } from '../../core/_requests'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import clsx from 'clsx'

const rewardPointScheme = Yup.object().shape({
  outlet_guid: Yup.string().required('Outlet tidak boleh kosong'),
  full_name: Yup.string().required('Fullname tidak boleh kosong'),
  gender: Yup.string().required('Gender tidak boleh kosong'),
})

const rewardPointInitialValue = {
  type_rule: 'transaction', // transaction, registration, survey, referral
  code_rule: '',
  name: '',
  description: '',
  reward_type: 'percentage', // fixed, multiplier, percentage
  reward_value: 0,
  reward_transaction_point: 100,
  reward_member_point: 20,
  rule_start_date: '2024-01-01T00:00:00Z',
  rule_end_date: '2024-12-31T23:59:59Z',
  rule_days: [
    {
      day: ''
    },
  ],
  terms_and_condition: null,
  rule_limit_periode: 'bulan', // Harian, bulanan
  limit_user: 20,
  status: false
}

const optionsRuleType = [
  { value: 'transaction', label: 'Transaction' },
  { value: 'registration', label: 'Registration' },
  { value: 'survey', label: 'Survey' },
  { value: 'referral', label: 'Referral' },
]

const optionsRewardType = [
  { value: 'fixed', label: 'Fixed' },
  { value: 'multiplier', label: 'Multiplier' },
  { value: 'percentage', label: 'Percentage' },
]

const optionsLimitPeriode = [
  { value: 'harian', label: 'Hari' },
  { value: 'minggu', label: 'Minggu' },
  { value: 'bulan', label: 'Bulan' },
]

const RewardPointForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const [fromDate, setFromDate] = useState<Moment>()
  const [toDate, setToDate] = useState<Moment>()

  const { data: response } = useQuery(
    `${QUERIES.CUSTOMER_LIST}-customer-${id}`,
    () => {
      return getRewardPointById(id)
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
    validationSchema: rewardPointScheme,
    initialValues: rewardPointInitialValue,
    onSubmit: async (values) => {

      // if (!id) {
      //   createRewardPoint(values)
      //     .then((data) => {
      //       navigate('/sales-marketing/customer/list')
      //     })
      //     .catch((err) => console.error(err))
      //   return
      // }

      // updateRewardPoint(id, values)
      //   .then((data) => {
      //     navigate('/sales-marketing/customer/list')
      //   })
      //   .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      // setValues({
      //   outlet_guid: data?.outlet_guid || '',
      //   outlet_name: data?.outlet_data?.name || '',
      //   customer_type_guid: data?.customer_type_guid || '1',
      //   full_name: data?.full_name || '',
      //   phone_number: data?.phone_number || '',
      //   email: data?.email || '',
      //   profile_picture: data?.profile_picture || '',
      //   date_of_birth: data?.date_of_birth || '',
      //   gender: data?.gender || '',
      //   main_address: data?.main_address || '',
      //   additional_address: data?.additional_address || [],
      //   province: data?.province || '',
      //   city: data?.city || '',
      //   membership_status: 'Non Active',
      //   membership_level: 'silver',
      //   referal_code: 'EXAMPLE001',
      //   downline: '',
      //   point: 0,
      // })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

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
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Rule Type</label>
                    <DropdownSelect
                      options={optionsRuleType}
                      placeholder='Rule Type'
                      isValid={!Boolean(errors?.type_rule)}
                      errorMessage={errors?.type_rule}
                      isDisabled={isReadOnly}
                      value={values.type_rule ? { label: values.type_rule, value: values.type_rule } : null}
                      onChange={(e: any) => setValues({ ...values, type_rule: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Code Rule'
                      isValid={!Boolean(errors?.code_rule)}
                      errorMessage={errors?.code_rule}
                      value={values.code_rule}
                      onChange={handleChange('code_rule')}
                      onBlur={handleBlur('code_rule')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Name'
                      isValid={!Boolean(errors?.name)}
                      errorMessage={errors?.name}
                      value={values.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Reward Type</label>
                    <DropdownSelect
                      options={optionsRewardType}
                      placeholder='Reward Type'
                      isValid={!Boolean(errors?.reward_type)}
                      errorMessage={errors?.reward_type}
                      isDisabled={isReadOnly}
                      value={values.reward_type ? { label: values.reward_type, value: values.reward_type } : null}
                      onChange={(e: any) => setValues({ ...values, reward_type: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Multiplier per Transaction'
                      type='number'
                      value={values.reward_value}
                      onChange={handleChange('reward_value')}
                      onBlur={handleBlur('reward_value')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Reward Transaction Point'
                      type='number'
                      value={values.reward_transaction_point}
                      onChange={handleChange('reward_transaction_point')}
                      onBlur={handleBlur('reward_transaction_point')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Reward Member Point'
                      type='number'
                      value={values.reward_member_point}
                      onChange={handleChange('reward_member_point')}
                      onBlur={handleBlur('reward_member_point')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Rule From</label>
                    <div className='d-flex align-items-center position-relative w-100'>
                      <SingleDatePicker
                        startDate={moment().format('MM/DD/yyyy HH:mm')}
                        placeholder='Select Date From'
                        timePicker
                        onCallback={(start) => {
                          setFromDate(start)
                        }}
                        customInput={
                          <div className='position-relative w-100'>
                            <span
                              className={clsx('form-control w-100 pe-10')}
                              style={{ zIndex: 1 }}
                            >
                              {fromDate
                                ? fromDate.format('DD MMMM yyyy hh:mm A')
                                : moment().local().format('DD MMMM yyyy 00:00') + ' AM'}
                            </span>
                            <input
                              type='text'
                              className='position-absolute form-control w-100 h-100 pe-10'
                              style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                              readOnly={true}
                            />
                          </div>
                        }
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Rule To</label>
                    <div className='d-flex align-items-center position-relative w-100'>
                      <SingleDatePicker
                        startDate={moment().format('MM/DD/yyyy HH:mm')}
                        placeholder='Select Date From'
                        timePicker
                        onCallback={(start) => {
                          setFromDate(start)
                        }}
                        customInput={
                          <div className='position-relative w-100'>
                            <span
                              className={clsx('form-control w-100 pe-10')}
                              style={{ zIndex: 1 }}
                            >
                              {fromDate
                                ? fromDate.format('DD MMMM yyyy hh:mm A')
                                : moment().local().format('DD MMMM yyyy 00:00') + ' AM'}
                            </span>
                            <input
                              type='text'
                              className='position-absolute form-control w-100 h-100 pe-10'
                              style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                              readOnly={true}
                            />
                          </div>
                        }
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </div>
                  <div className='col-6 mb-10'>
                    <label className='required form-label'>Rule Limit Periode</label>
                    <DropdownSelect
                      options={optionsLimitPeriode}
                      placeholder='Rule Limit Periode'
                      isValid={!Boolean(errors?.rule_limit_periode)}
                      errorMessage={errors?.rule_limit_periode}
                      isDisabled={isReadOnly}
                      value={values.rule_limit_periode ? { label: values.rule_limit_periode, value: values.rule_limit_periode } : null}
                      onChange={(e: any) => setValues({ ...values, rule_limit_periode: e.label })}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Rule Limit Use'
                      type='number'
                      value={values.limit_user}
                      onChange={handleChange('limit_user')}
                      onBlur={handleBlur('limit_user')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <label className={'required form-label'}>Status</label>
                    <div className='switch switch-icon'>
                      <div className='form-check form-check-custom form-check-solid form-switch mb-2'>
                        <input
                          className='form-check-input'
                          type='checkbox'
                          name='layout-builder[layout][aside][minimize]'
                          checked={values.status}
                          onChange={() => setValues({ ...values, status: !values.status })}
                        />
                      </div>
                    </div>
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

export { RewardPointForm }
