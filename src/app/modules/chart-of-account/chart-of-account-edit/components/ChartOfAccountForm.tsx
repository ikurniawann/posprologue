import { FC, useEffect, useLayoutEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { KTCard, KTSVG, QUERIES, isNotEmpty, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import Select from 'react-select'
import * as Yup from 'yup'
import { useQuery } from 'react-query'
import { createChartofAccount, getChartofAccountById, updateChartofAccount } from '../../core/_requests'
import { useFormik } from 'formik'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'
import { initialFilterCOA } from '@/app/core/accounting/coa/_model'
import { initialFilterCOACategory } from '@/app/core/accounting/coa-category/_model'
import { getCoaCategoryDropdown } from '@/app/core/accounting/coa-category/_requests'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'

const chartofAccountScheme = Yup.object().shape({
  account_category_id: Yup.string().required('Category tidak boleh kosong'),
  account_code: Yup.string().required('Fullname tidak boleh kosong'),
})

const chartofAccountInitialValue = {
  account_category_id: '',
  account_category_name: '',
  is_looked: false,
  is_automation: false,
  account_code: '',
  account_name: {
    en: '',
    id: ''
  }
}

const optionsMonth = [
  { value: 'Januari', label: 'Januari' },
  { value: 'Februari', label: 'Februari' },
  { value: 'Maret', label: 'Maret' },
  { value: 'April', label: 'April' },
  { value: 'Mei', label: 'Mei' },
  { value: 'Juni', label: 'Juni' },
  { value: 'Juli', label: 'Juli' },
  { value: 'Agustus', label: 'Agustus' },
  { value: 'September', label: 'September' },
  { value: 'Oktober', label: 'Oktober' },
  { value: 'November', label: 'November' },
  { value: 'Desember', label: 'Desember' },
]

const ChartOfAccountForm: FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)


  const { data: response } = useQuery(
    `${QUERIES.CHART_OF_ACCOUNT_LIST}-account-${id}`,
    () => {
      return getChartofAccountById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const loadCoaCategory = async (inputValue: any) => {
    try {
      const requestBody = initialFilterCOACategory;
      requestBody!.filter!.set_category_name = inputValue !== ''
      requestBody!.filter!.category_name = inputValue
      requestBody!.limit = 50;
      const data = await getCoaCategoryDropdown(requestBody);

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.id,
        label: item.category_name?.en!,
      }));

      return options;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: chartofAccountScheme,
    initialValues: chartofAccountInitialValue,
    onSubmit: async (values) => {

      if (!id) {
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
        account_category_id: data?.account_category?.guid || '',
        account_category_name: data?.account_category?.category_name?.en || '',
        is_looked: data?.is_looked || false,
        is_automation: data?.is_automation || false,
        account_code: data?.account_code || '',
        account_name: data?.account_name!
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
                <div className='col-6 mb-10'>
                  <InputGroup
                    label='Name'
                    isValid={!Boolean(errors?.account_name)}
                    errorMessage={errors?.account_name?.en}
                    value={values.account_name.en}
                    onChange={(e: any) => setValues({ ...values, account_name: {en: e.target.value, id: e.target.value} })}
                    onBlur={handleBlur('account_name')}
                    readOnly={isReadOnly}
                  />
                </div>
                <div className='col-6 mb-10'>
                  <InputGroup
                    label='Nomor'
                    value={values.account_code}
                    onChange={handleChange('account_code')}
                    onBlur={handleBlur('account_code')}
                    readOnly={isReadOnly}
                  />
                </div>
                <div className='col-6 mb-10'>
                  <label className='required form-label'>Category</label>
                  <DropdownAsyncSelect
                    loadOptions={loadCoaCategory}
                    placeholder='Select Category'
                    isDisabled={isReadOnly}
                    value={values.account_category_id ? { label: values.account_category_name, value: values.account_category_id } : null}
                    onChange={(e: any) => setValues({ ...values, account_category_name: e.label, account_category_id: e.value })}
                  />
                </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Balance'
                      // value={values.}
                      onChange={handleChange('balance')}
                      onBlur={handleBlur('balance')}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div className='col-6 mb-10'>
                    <InputGroup
                      label='Begining Balance'
                      // value={values.}
                      onChange={handleChange('balance')}
                      onBlur={handleBlur('balance')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  {/* <div className='col-6 mb-10'>
                    <InputTextAreaGroup
                      label='Description'
                      // value={values.}
                      onChange={handleChange('balance')}
                      onBlur={handleBlur('balance')}
                      readOnly={isReadOnly}
                    />
                </div> */}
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
              <button className='btn btn-primary' type="submit">Save Changes</button>
            </div>
          )}
        </div>
      </form>
    </div>
  </div>
  )
}


export default ChartOfAccountForm
