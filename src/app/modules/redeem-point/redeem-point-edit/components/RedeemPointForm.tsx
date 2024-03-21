import { isNotEmpty, QUERIES } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useFormik } from 'formik'
import { Moment } from 'moment'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { createRedeemPoint, getRedeemPointById, updateRedeemPoint } from '../../core/_requests'
import { RedeemPoint } from '../../core/_models'
import { RedeemPointTermConditionForm } from './RedeemPointTermConditionForm'
import { useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { formatRupiah, removeDots } from '@/app/utils'
import { toast } from 'react-toastify'
import { RESP } from '@/_metronic/helpers/network/network-consts'

const rewardPointScheme = Yup.object().shape({
  type_rule: Yup.string().required('Type Rule tidak boleh kosong'),
  code_rule: Yup.string().required('Code Rule tidak boleh kosong'),
  name: Yup.string().required('Name tidak boleh kosong'),
  description: Yup.string().required('Description tidak boleh kosong'),
})

const rewardPointInitialValue: RedeemPoint = {
  type_rule: '', // transaction, registration, survey, referral
  code_rule: '',
  name: '',
  description: '',
  exchange_type: '',
  exchange_point: 0,
  exchange_amount: 0,
  rule_days: [],
  rule_terms_condition: [],
  status: true
}

const optionsRuleType = [
  { value: 'Transaction', label: 'Transaction' },
  { value: 'Redeem voucher', label: 'Redeem Voucher' },
]

const optionsRedeemType = [
  { value: 'Nominal', label: 'Nominal' },
  { value: 'Percentage', label: 'Percentage' },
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

const RedeemPointForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const [ruleTermsCondition, setRuleTermsCondition] = useState<any>([])

  const { data: response } = useQuery(
    `${QUERIES.REDEEM_POINT_LIST}-redeem-point-${id}`,
    () => {
      return getRedeemPointById(id)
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

      if (!id) {
        createRedeemPoint(values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/crm/rule/redeem-point/list')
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

      updateRedeemPoint(id, values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/crm/rule/redeem-point/list')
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

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(values.exchange_amount?.toString() || '0'))
    return formatRupiah(inNum ?? 0)
  }, [values.exchange_amount])

  const handleAmount = (event) => {
    let value = parseFloat(event.target.value?.replaceAll('.', ''))
    if (isNaN(value)) {
      value = 0
    }
    let price = value
    if (!price) {
      price = 0
    }

    setValues({ ...values, exchange_amount: price })
  }

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        type_rule: data?.type_rule || '',
        code_rule: data?.code_rule || '',
        name: data?.name || '',
        description: data?.description || '',
        exchange_type: data?.exchange_type || '',
        exchange_point: data?.exchange_point || 0,
        exchange_amount: data?.exchange_amount || 0,
        rule_days: data?.rule_days || [],
        rule_terms_condition: data?.rule_terms_condition || [],
        status: data?.status!
      })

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
                    <InputTextAreaGroup
                      label='Description'
                      isValid={!Boolean(errors?.description)}
                      errorMessage={errors?.description}
                      disabled={isReadOnly}
                      value={values.description}
                      onBlur={handleBlur('description')}
                      onChange={(e: any) => setValues({ ...values, description: e.target.value })}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <label className='form-label'>Exchange Type</label>
                    <DropdownSelect
                      options={optionsRedeemType}
                      placeholder='Exchange Type'
                      isDisabled={isReadOnly}
                      value={values.exchange_type ? { label: values.exchange_type, value: values.exchange_type } : null}
                      onChange={(e: any) => setValues({ ...values, exchange_type: e.label })}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Exchange Point'
                      type='number'
                      value={values.exchange_point}
                      onChange={handleChange('exchange_point')}
                      onBlur={handleBlur('exchange_point')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div className='col-4 mb-10'>
                    <InputGroup
                      label='Exchange Amount'
                      type='number'
                      value={getValue}
                      onChange={handleAmount}
                      onBlur={handleBlur('exchange_amount')}
                      readOnly={isReadOnly}
                      required={false}
                    />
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
                    <RedeemPointTermConditionForm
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
                <button disabled={!Boolean(values.description)} className='btn btn-primary' type='submit'>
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
