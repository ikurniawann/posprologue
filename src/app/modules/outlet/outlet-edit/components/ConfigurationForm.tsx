import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useFormik } from 'formik'
import { ChangeEvent, useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { KTCard, KTIcon, isNotEmpty } from '../../../../../_metronic/helpers'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import {
  initialCreateOutletConfiguration,
  initialUpdateOutletConfiguration,
} from '../../core/_models'
import {
  createOutletConfiguration,
  updateOutletConfiguration
} from '../../core/_requests'
import { useOutletForm } from '../core/OutletFormProvider'

const optionsMailType = [
  {value: 'Daily Sales', label: 'Daily Sales'},
  {value: 'Inventory Alert', label: 'Inventory Alert'},
  {value: 'Account Receivable Notification', label: 'Account Receivable Notification'},
  {value: 'Employee Contract Notification', label: 'Employee Contract Notification'},
  {value: 'Outlet Partnership Contract', label: 'Outlet Partnership Contract'},
]

const configurationScheme = Yup.object().shape({
  tax_amount: Yup.string().nullable().default('0'),
  service_amount: Yup.string().nullable().default('0'),
  tax_order_number: Yup.number().nullable().default(1),
})

const configurationInitialValue = {
  tax_amount: '0',
  service_amount: '0',
  tax_order_number: 1,
  guid_configuration: '',
}

type BaseOption = {
  label: string
  value: any
}
type FormDynamicProps = {
  pushmailType: BaseOption | undefined
  email: string
  customField: string
}

const initialFormDynamic: Array<FormDynamicProps> = [
  {
    pushmailType: undefined,
    email: '',
    customField: '',
  },
]

const ConfigurationFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [formDynamic, setFormDynamic] = useState<FormDynamicProps[]>([])
  const {
    updateConfigurationFormValue,
    updateConfigurationFormValid,
    generalInformationFormValue,
    generalInformationFormValid,
    organizationFormValue,
    organizationFormValid,
    configurationFormValue,
    configurationFormValid,
  } = useOutletForm()
  const {data, refetch} = useDetailResponse()

  const addAnotherVariant = () => {
    setFormDynamic((prevValue) => [
      ...prevValue,
      {
        pushmailType: undefined,
        email: '',
        customField: '',
      },
    ])
  }

  const deleteForm = (index: number) => {
    const copyFormVariant = [...formDynamic]
    setFormDynamic(copyFormVariant.filter((_, ix) => ix !== index))
  }

  const onChangePushmailType = (index: number) => (newValue) => {
    console.log(newValue)
    const copyVariant = [...formDynamic]
    copyVariant[index].pushmailType = newValue
    setFormDynamic(copyVariant)
  }

  const onChangeDynamicForm =
    (index: number) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const {name, value} = event.target

      if (name === 'email') {
        const copyVariant = [...formDynamic]
        copyVariant[index].email = value
        setFormDynamic(copyVariant)
      } else if (name === 'customField') {
        const copyVariant = [...formDynamic]
        copyVariant[index].customField = value
        setFormDynamic(copyVariant)
      }
    }

  const getOptions = () => {
    const currentVariantTypes = formDynamic
      .filter((x) => Boolean(x.pushmailType))
      .map((x) => x.pushmailType?.value)
    return optionsMailType?.filter((variant) => !currentVariantTypes?.includes(variant?.value))
  }

  const canDeleteVariant = useMemo(() => formDynamic?.length > 1, [formDynamic])
  const canAddAnotherVariant = useMemo(
    () => formDynamic?.length < optionsMailType?.length,
    [formDynamic]
  )

  const {
    handleChange,
    handleBlur,
    handleSubmit,
    setValues,
    setFieldValue,
    values,
    errors,
    touched,
    isValid,
  } = useFormik({
    validationSchema: configurationScheme,
    initialValues: configurationInitialValue,
    validateOnMount: false,
    validateOnBlur: true,
    validateOnChange: true,
    validate(values) {
      values.tax_amount = parseFloat(values.tax_amount).toFixed(2)
      values.service_amount = parseFloat(values.service_amount).toFixed(2)
    },
    onSubmit: (values) => {
      if (!id) {
        const createRequestBody = initialCreateOutletConfiguration

        createRequestBody.outlet_guid = id
        createRequestBody.tax_order_number = values.tax_order_number
        createRequestBody.service_amount = values.service_amount
        createRequestBody.tax_amount = values.tax_amount

        formDynamic.forEach((element) => {
          const req = {
            type: element.pushmailType?.label || '',
            email: element.email || '',
            custom_field: element.customField || null,
          }
          if (req.type) createRequestBody?.email?.push(req)
        })

        console.log(createRequestBody)

        createOutletConfiguration(createRequestBody)
          .then((data) => {
            navigate('/master-data/outlet/list')
          })
          .catch((err) => console.error(err))
        return
      }

      const updateRequestBody = initialUpdateOutletConfiguration

      updateRequestBody.tax_order_number = values.tax_order_number
      updateRequestBody.service_amount = values.service_amount
      updateRequestBody.tax_amount = values.tax_amount

      console.log(updateRequestBody.email)
      console.log(formDynamic)
      formDynamic.forEach((element) => {
        if (element.pushmailType) {
          const req = {
            type: element.pushmailType?.label || '',
            email: element.email || '',
            custom_field: element.customField || null,
          }
          updateRequestBody?.email?.push(req)
        }
      })

      console.log(updateRequestBody.email)

      if (values.guid_configuration) {
        updateOutletConfiguration(values.guid_configuration, updateRequestBody)
          .then((data) => {
            navigate('/master-data/outlet/list')
          })
          .catch((err) => console.error(err))
      }
    },
  })

  useEffect(() => {
    if (id && data) {
      setValues({
        tax_amount: data?.outlet_configuration?.tax_amount?.toString() || '0',
        service_amount: data?.outlet_configuration?.service_amount?.toString() || '0',
        tax_order_number: data?.outlet_configuration?.tax_order_number || 1,
        guid_configuration: data?.outlet_configuration?.guid || '',
      })
      if (data?.outlet_configuration?.email) {
        data?.outlet_configuration?.email.forEach((element) => {
          const type = {
            label: element.type || '',
            value: element.type || '',
          }

          setFormDynamic((prevValue) => [
            ...prevValue,
            {
              pushmailType: type,
              email: element.email || '',
              customField: element.custom_field || '',
            },
          ])
        })
      }
    }
  }, [id, data])

  useEffect(() => {
    if (id) {
      refetch()
    }
  }, [id])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    updateConfigurationFormValid(isValid)
    updateConfigurationFormValue(values)
  }, [values, isValid])

  return (
    <>
      <KTCard className='py-4 mt-9'>
        <div
          className='card-header border-0 cursor-pointer'
          role='button'
          data-bs-toggle='collapse'
          data-bs-target='#kt_detail_information'
          aria-expanded='true'
          aria-controls='kt_detail_information'
        >
          <div className='card-title m-0'>
            <h3 className='fw-bolder m-0'>Configuration</h3>
          </div>
        </div>
        <div id='kt_detail_information' className='collapse show'>
          <form className='form' onSubmit={handleSubmit}>
            <div className='card-body border-top p-9'>
              <div className='row mb-6'>
                <label className='col-lg-4 col-form-label fw-bold fs-6'>
                  <span className=''>Tax (%)</span>
                </label>
                <div className='col-lg-8 fv-row'>
                  <InputGroup
                    type='number'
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
                    type='number'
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
                    type='number'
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
              {formDynamic.map((form, ix) => (
                <div key={ix} data-repeater-item=''>
                  <div className='row mb-6'>
                    <label className='col-lg-4 col-form-label fw-bold fs-6'>Pushmail Type</label>
                    <div className='col-lg-8 fv-row'>
                      <DropdownSelect
                        key={`variant-type-${JSON.stringify(form)}`}
                        options={getOptions()}
                        placeholder='Select a Pushmail Type'
                        value={form?.pushmailType}
                        onChange={onChangePushmailType(ix)}
                        isClearable
                        isDisabled={isReadOnly}
                      />
                    </div>
                  </div>
                  <div className='row mb-6'>
                    <label className='col-lg-4 col-form-label fw-bold fs-6'>
                      <span>Email</span>
                    </label>
                    <div className='col-lg-8 fv-row'>
                      <InputGroup
                        name='email'
                        placeholder='Email'
                        value={form.email}
                        onChange={onChangeDynamicForm(ix)}
                        readOnly={isReadOnly}
                      />
                    </div>
                  </div>
                  <div className='row mb-2'>
                    <label className='col-lg-4 col-form-label fw-bold fs-6'>
                      <span>Custom Field</span>
                    </label>
                    <div className='col-lg-8 fv-row'>
                      <InputGroup
                        name='customField'
                        placeholder='Custom Field'
                        value={form.customField}
                        onChange={onChangeDynamicForm(ix)}
                        readOnly={isReadOnly}
                      />
                    </div>
                  </div>
                  {!isReadOnly && (
                    <div className='d-flex justify-content-end mb-6'>
                      <button
                        type='button'
                        data-repeater-delete=''
                        disabled={!canDeleteVariant}
                        onClick={() => deleteForm(ix)}
                        className='btn btn-sm btn-light-danger'
                      >
                        <KTIcon iconName='cross' className='fs-1' />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {!isReadOnly && (
                <div className='form-group mt-5'>
                  <button
                    type='button'
                    data-repeater-create=''
                    className='btn btn-sm btn-light-primary'
                    onClick={addAnotherVariant}
                    disabled={!canAddAnotherVariant}
                  >
                    <i className='ki-duotone ki-plus fs-2'></i>Add More
                  </button>
                </div>
              )}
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
        </div>
      </KTCard>
    </>
  )
}

export { ConfigurationFormPage }

