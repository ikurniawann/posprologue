import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { initialFilterCOACategory } from '@/app/core/accounting/coa-category/_model'
import { getCoaCategoryDropdown } from '@/app/core/accounting/coa-category/_requests'
import { useAuth } from '@/app/modules/auth'
import { useFormik } from 'formik'
import { FC, useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { QUERIES, isNotEmpty } from '../../../../../_metronic/helpers'
import { useQueryRequest } from '../../core/QueryRequestProvider'
import { initialFilter } from '../../core/_models'
import {
  createChartofAccount,
  getChartofAccountById,
  getChartofAccounts,
  updateChartofAccount,
} from '../../core/_requests'
import { DropdownCategory } from './DropdownCategory'

const chartofAccountScheme = Yup.object().shape({
  account_category_id: Yup.string().required('Category tidak boleh kosong'),
  account_code: Yup.string().required('Fullname tidak boleh kosong'),
})

const chartofAccountInitialValue = {
  brand_id: '',
  account_category_id: '',
  account_category_name: '',
  is_looked: false,
  is_automation: false,
  account_code: '',
  account_name: {
    en: '',
    id: '',
  },
}

const ChartOfAccountForm: FC = () => {
  const location = useLocation()
  const {currentUser} = useAuth()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const {updateState} = useQueryRequest()

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

  const {data: response} = useQuery(
    `${QUERIES.CHART_OF_ACCOUNT_LIST}-account-${id}`,
    () => {
      return getChartofAccountById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: chartofAccountScheme,
    initialValues: chartofAccountInitialValue,
    onSubmit: async (values) => {
      if (!id) {
        values.brand_id = currentUser?.detail_data?.outlet?.brand_id!
        createChartofAccount(values)
          .then((data) => {
            navigate('/finance-of-accounting/chart-of-account/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateChartofAccount(id, values)
        .then((data) => {
          navigate('/finance-of-accounting/chart-of-account/list')
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        brand_id: data?.brand?.id || '',
        account_category_id: data?.account_category?.guid || '',
        account_category_name: data?.account_category?.category_name?.en || '',
        is_looked: data?.is_looked || false,
        is_automation: data?.is_automation || false,
        account_code: data?.account_code || '',
        account_name: data?.account_name!,
      })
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
                  <h2>Information</h2>
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                  <div className='col-12 mb-10'>
                    <div className='col-6'>
                      <label className='required form-label'>Category</label>
                      <DropdownCategory
                        placeholder='Select Category'
                        currentValue={
                          values.account_category_id
                            ? {
                                label: values.account_category_name,
                                value: values.account_category_id,
                              }
                            : null
                        }
                        onValueChange={async (e) => {
                          values.account_category_name = e.label
                          values.account_category_id = e.value
                          setValues({
                            ...values,
                            account_category_name: e.label,
                            account_category_id: e.value,
                          })

                          const response = await getChartofAccounts({
                            sort: 'DESC',
                            filter: {
                              ...initialFilter.filter,
                              account_category_id: e.value,
                              set_account_category_id: true,
                            },
                            limit: 1,
                            ...updateState,
                          })
                          if (response.response?.data?.length! > 0) {
                            try {
                              const data = response?.response?.data![0]
                              setValues({
                                ...values,
                                account_code: (parseInt(data?.account_code!) + 1).toString(),
                              })
                            } catch (error) {
                              setValues({...values, account_code: e?.order_point + '00001'})
                            }
                          }
                        }}
                        isDisabled={isReadOnly}
                      />
                    </div>
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Account Name'
                      isValid={!Boolean(errors?.account_name)}
                      errorMessage={errors?.account_name?.en}
                      value={values.account_name.en}
                      onChange={(e: any) =>
                        setValues({
                          ...values,
                          account_name: {en: e.target.value, id: e.target.value},
                        })
                      }
                      onBlur={handleBlur('account_name')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Account Code'
                      value={values.account_code}
                      onChange={handleChange('account_code')}
                      onBlur={handleBlur('account_code')}
                      readOnly={isReadOnly}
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

export default ChartOfAccountForm
