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
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import clsx from 'clsx'
import { RewardPoint } from '../../core/_models'
import { RewardPointTermConditionForm } from './RewardPointTermConditionForm'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'

const rewardPointScheme = Yup.object().shape({
  type_rule: Yup.string().required('Type Rule tidak boleh kosong'),
  code_rule: Yup.string().required('Code Rule tidak boleh kosong'),
  name: Yup.string().required('Name tidak boleh kosong'),
  reward_member_point: Yup.string().required('Reward Member Point tidak boleh kosong'),
  rule_limit_periode: Yup.string().required('Rule Limit Periode tidak boleh kosong'),
})

const rewardPointInitialValue: RewardPoint = {
  type_rule: '', // transaction, registration, survey, referral
  code_rule: '',
  name: '',
  description: '',
  reward_type: '', // fixed, multiplier, percentage
  reward_value: 0,
  reward_transaction_point: 0,
  reward_member_point: 0,
  rule_start_date: '2024-01-01T00:00:00Z',
  rule_end_date: '2024-12-31T23:59:59Z',
  rule_days: [],
  rule_terms_condition: [],
  rule_limit_periode: '', // Harian, bulanan
  limit_user: 0,
  status: true
}

const optionsRuleType = [
  { value: 'Transaction', label: 'Transaction' },
  { value: 'Registration', label: 'Registration' },
  { value: 'Survey', label: 'Survey' },
  { value: 'Referral', label: 'Referral' },
]

const optionsRewardType = [
  { value: 'Fixed', label: 'Fixed' },
  { value: 'Multiplier', label: 'Multiplier' },
  { value: 'Percentage', label: 'Percentage' },
]

const optionsLimitPeriode = [
  { value: 'Harian', label: 'Hari' },
  { value: 'Minggu', label: 'Minggu' },
  { value: 'Bulan', label: 'Bulan' },
]

const optionsRuleDays = [
  { value: 'Monday', label: 'Senin' },
  { value: 'Tuesday', label: 'Selasa' },
  { value: 'Wednesday', label: 'Rabu' },
  { value: 'Thursday', label: 'Kamis' },
  { value: 'Friday', label: "Jum'at" },
  { value: 'Saturday', label: 'Sabtu' },
  { value: 'Sunday', label: 'Minggu' },
]

const RewardPointForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const [fromDate, setFromDate] = useState<Moment>()
  const [toDate, setToDate] = useState<Moment>()

  const [ruleTermsCondition, setRuleTermsCondition] = useState<any>([])

  const { data: response } = useQuery(
    `${QUERIES.REWARD_POINT_LIST}-reward-point-${id}`,
    () => {
      return getRewardPointById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const isAllSelected = () => {

    const all_selected = (values.rule_days ?? []).length === 7

    return all_selected
  }

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: rewardPointScheme,
    initialValues: rewardPointInitialValue,
    onSubmit: async (values) => {

      const start_init = moment().format('YYYY-MM-DD') + 'T00:00:00.000Z'
      const end_init = moment().format('YYYY-MM-DD') + 'T23:59:59.000Z'
      
      values.rule_start_date = fromDate ? fromDate?.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]') : start_init
      values.rule_end_date =  toDate ? toDate?.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]') : end_init

      if (!id) {
        createRewardPoint(values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/crm/rule/reward-point/list')
              return
            }
  
            toast.error(data?.response?.message_en)
          })
          .catch((err) => {
            console.error(err)
            toast.error(err?.response?.data?.message)
          })
        return
      }

      updateRewardPoint(id, values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/crm/rule/reward-point/list')
            return
          }

          toast.error(data?.response?.message_en)
        })
        .catch((err) => {
          console.error(err)
          toast.error(err?.response?.data?.message)
        })
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        type_rule: data?.type_rule || '',
        code_rule: data?.code_rule || '',
        name: data?.name || '',
        description: data?.description || '',
        reward_type: data?.reward_type || '',
        reward_value: data?.reward_value || 0,
        reward_transaction_point: data?.reward_transaction_point || 0,
        reward_member_point: data?.reward_member_point || 0,
        rule_start_date: data?.rule_start_date,
        rule_end_date: data?.rule_end_date,
        rule_days: data?.rule_days || [],
        rule_terms_condition: data?.rule_terms_condition || [],
        rule_limit_periode: data?.rule_limit_periode || 'bulan',
        limit_user: data?.rule_limit_use || 1,
        status: data?.status!
      })

      setFromDate(moment(data?.rule_start_date))
      setToDate(moment(data?.rule_end_date))
      setRuleTermsCondition(data?.rule_terms_condition || [])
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
                  <div className='col-4 mb-10'>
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
                  <div className='col-4 mb-10'>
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
                  <div className='col-4 mb-10'>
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
                  <div className='col-4 mb-10'>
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
                  {values?.reward_type?.toLowerCase() === 'multiplier' && <div className='col-4 mb-10'>
                    <InputGroup
                      label='Multiplier per Transaction'
                      type='number'
                      value={values.reward_value}
                      onChange={handleChange('reward_value')}
                      onBlur={handleBlur('reward_value')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>}
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Reward Transaction Point'
                      type='number'
                      value={values.reward_transaction_point}
                      onChange={handleChange('reward_transaction_point')}
                      onBlur={handleBlur('reward_transaction_point')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Reward Member Point'
                      type='number'
                      value={values.reward_member_point}
                      onChange={handleChange('reward_member_point')}
                      onBlur={handleBlur('reward_member_point')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-4 mb-10'>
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
                  <div className='col-4 mb-10'>
                    <label className='required form-label'>Rule To</label>
                    <div className='d-flex align-items-center position-relative w-100'>
                      <SingleDatePicker
                        startDate={moment().format('MM/DD/yyyy HH:mm')}
                        placeholder='Select Date From'
                        timePicker
                        onCallback={(start) => {
                          setToDate(start)
                        }}
                        customInput={
                          <div className='position-relative w-100'>
                            <span
                              className={clsx('form-control w-100 pe-10')}
                              style={{ zIndex: 1 }}
                            >
                              {toDate
                                ? toDate.format('DD MMMM yyyy hh:mm A')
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
                  <div className='col-12 mb-10'>
                    <label className='form-label'>Rule Days</label>
                    <div className='form-check form-check-custom form-check-solid me-5'>
                      <>
                        <input
                          disabled={isReadOnly}
                          className='form-check-input'
                          type='checkbox'
                          checked={isAllSelected()}
                          onChange={
                            () =>
                              isAllSelected() ?
                                setValues({ ...values, rule_days: [] }) :
                                setValues({
                                  ...values, rule_days: optionsRuleDays.map((item) => ({
                                    day: item.value,
                                  }))
                                })}
                        />
                        <label className='form-check-label fw-bold me-3' htmlFor='inlineCheckbox1'>
                          All
                        </label>
                      </>
                      {optionsRuleDays.map((item) => {

                        const is_checked = Boolean(values?.rule_days?.find((itemRule) => itemRule.day === item.value))

                        return <>
                          <input
                            disabled={isReadOnly}
                            className='form-check-input'
                            type='checkbox'
                            checked={is_checked}
                            onChange={
                              () => setValues(
                                {
                                  ...values,
                                  // jika is checked true maka hapus checklist, jika is checked false maka add to checklist
                                  rule_days: is_checked ?
                                    values.rule_days?.filter((itemRule) => itemRule.day !== item.value) :
                                    [...values.rule_days!, { day: item.value }]
                                }
                              )
                            }
                          />
                          <label className='form-check-label fw-bold me-3' htmlFor='inlineCheckbox1'>
                            {item.label}
                          </label>
                        </>
                      })}
                    </div>
                  </div>
                  <div className='col-4'>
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
                  <div className='col-4'>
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
                  <div className='col-4'>
                    <label className={'required form-label'}>Status</label>
                    <div className='switch switch-icon'>
                      <div className='form-check form-check-custom form-check-solid form-switch mb-2'>
                        <input
                          disabled={isReadOnly}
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
            <div className='col-12 mb-10'>
                    <RewardPointTermConditionForm
                      readOnly={isReadOnly}
                      currents={ruleTermsCondition}
                      onChange={(value: any) => {
                        setValues({ ...values, rule_terms_condition: value })
                      }}
                    />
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
