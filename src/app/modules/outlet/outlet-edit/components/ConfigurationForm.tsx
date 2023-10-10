import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useFormik} from 'formik'
import {useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {KTIcon, KTSVG, QUERIES, isNotEmpty} from '../../../../../_metronic/helpers'
import {ModalProvider} from '../../../order/core/_ModalProvider'
import {getOutletById} from '../../core/_requests'

const optionsMailType = [
  {value: 'Daily Sales', label: 'Daily Sales'},
  {value: 'Inventory Alert', label: 'Inventory Alert'},
  {value: 'Account Receivable Notification', label: 'Account Receivable Notification'},
  {value: 'Employee Contract Notification', label: 'Employee Contract Notification'},
  {value: 'Outlet Partnership Contract', label: 'Outlet Partnership Contract'},
]

const configurationScheme = Yup.object().shape({
  tax_amount: Yup.number().nullable().default(0),
  service_amount: Yup.number().nullable().default(0),
  tax_order_number: Yup.number().nullable().default(0),
  email_configuration: Yup.string().nullable().default(''),
  custom_field: Yup.string().nullable().default(''),
})

const configurationInitialValue = {
  tax_amount: 0,
  service_amount: 0,
  tax_order_number: 0,
  email_configuration: '',
  custom_field: '',
}

const ConfigurationFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [selectedPushmailType, setSelectedPushmailType] = useState<any>([])

  const {data: response} = useQuery(
    `${QUERIES.OUTLET_LIST}-outlet-${id}`,
    () => {
      return getOutletById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: configurationScheme,
    initialValues: configurationInitialValue,
    onSubmit: (values) => {
      //   if (!id) {
      //     createOutletOrganization(values)
      //       .then((data) => {
      //         navigate('/master-data/outlet/list')
      //       })
      //       .catch((err) => console.error(err))
      //     return
      //   }
      //   updateOutletOrganization(id, values)
      //     .then((data) => {
      //       navigate('/master-data/outlet/list')
      //     })
      //     .catch((err) => console.error(err))
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'pushmail_type') {
      setSelectedPushmailType(value)
      //   setValues({
      //     ...values,
      //     organization_name: value.label || '',
      //   })
    }
  }

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        tax_amount: data?.outlet_configuration?.tax_amount || 0,
        service_amount: data?.outlet_configuration?.service_amount || 0,
        tax_order_number: data?.outlet_configuration?.tax_order_number || 0,
        email_configuration: data?.outlet_configuration?.email || '',
        custom_field: '',
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    console.log(id)
  }, [])

  return (
    <>
      <ModalProvider>
        <form className='form' onSubmit={handleSubmit}>
          <div className='card-body border-top p-9'>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>
                <span className=''>Tax (%)</span>
              </label>
              <div className='col-lg-8 fv-row'>
                <InputGroup
                  placeholder='Tax (%)'
                  isValid={!Boolean(errors?.tax_amount)}
                  errorMessage={errors?.tax_amount}
                  value={values.tax_amount}
                  onChange={handleChange('tax_amount')}
                  onBlur={handleBlur('tax_amount')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>
                <span className=''>Services (%)</span>
              </label>
              <div className='col-lg-8 fv-row'>
                <InputGroup
                  placeholder='Services (%)'
                  isValid={!Boolean(errors?.service_amount)}
                  errorMessage={errors?.service_amount}
                  value={values.service_amount}
                  onChange={handleChange('service_amount')}
                  onBlur={handleBlur('service_amount')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>
                <span className=''>Tax Order Number</span>
              </label>
              <div className='col-lg-8 fv-row'>
                <InputGroup
                  placeholder='Tax Order Number'
                  isValid={!Boolean(errors?.tax_order_number)}
                  errorMessage={errors?.tax_order_number}
                  value={values.tax_order_number}
                  onChange={handleChange('tax_order_number')}
                  onBlur={handleBlur('tax_order_number')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>Pushmail Type</label>
              <div className='col-lg-8 fv-row'>
                <DropdownSelect
                  isDisabled={isReadOnly}
                  options={optionsMailType}
                  value={selectedPushmailType}
                  onChange={onChangeSelected('pushmail_type')}
                  placeholder='Select Pushmail Type'
                />
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>
                <span>Email</span>
              </label>
              <div className='col-lg-8 fv-row'>
                <InputGroup
                  placeholder='Email'
                  isValid={!Boolean(errors?.email_configuration)}
                  errorMessage={errors?.email_configuration}
                  value={values.email_configuration}
                  onChange={handleChange('email_configuration')}
                  onBlur={handleBlur('email_configuration')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>
                <span>Custom Field</span>
              </label>
              <div className='col-lg-8 fv-row'>
                <InputGroup
                  placeholder='Custom Field'
                  isValid={!Boolean(errors?.custom_field)}
                  errorMessage={errors?.custom_field}
                  value={values.custom_field}
                  onChange={handleChange('custom_field')}
                  onBlur={handleBlur('custom_field')}
                  readOnly={isReadOnly}
                />
              </div>
            </div>
            <div className='d-flex justify-content-end'>
              <a href='#' className='btn btn-active-icon-primary btn-active-text-primary'>
                <KTIcon iconName='plus' className='fs-2' />
                Add More
              </a>
            </div>
          </div>
          {isReadOnly ? (
            <div className='card-footer d-flex justify-content-end py-6 px-9'>
              <Link to='/master-data/outlet/list'>
                <a href='#' className='btn btn-light'>
                  {isReadOnly ? 'Back' : 'Cancel'}
                </a>
              </Link>
            </div>
          ) : (
            <div className='card-footer d-flex justify-content-end py-6 px-9'>
              <Link to='/master-data/outlet/list'>
                <a href='#' className='btn btn-light me-5'>
                  {isReadOnly ? 'Back' : 'Cancel'}
                </a>
              </Link>
              <button type='submit' className='btn btn-primary'>
                Save
              </button>
            </div>
          )}
        </form>
      </ModalProvider>
    </>
  )
}

export {ConfigurationFormPage}
