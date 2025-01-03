import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useFormik} from 'formik'
import {ChangeEvent, useEffect, useMemo, useState} from 'react'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {KTCard, KTIcon, isNotEmpty} from '../../../../../_metronic/helpers'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {
  CreateConfigurationRequest,
  EmailConfiguration,
  UpdateConfigurationRequest,
  initialCreateOutletConfiguration,
  initialUpdateOutletConfiguration,
} from '../../core/_models'
import {
  createJoinOutletAndOrganization,
  createOutlet,
  createOutletConfiguration,
  createOutletOrganization,
  updateJoinOutletAndOrganization,
  updateOutlet,
  updateOutletConfiguration,
  updateOutletOrganization,
} from '../../core/_requests'
import {useOutletForm} from '../core/OutletFormProvider'
import {NETWORK_ERROR, RESP} from '@/_metronic/helpers/network/network-consts'
import {toast} from 'react-toastify'
import {isAxiosError} from 'axios'

const optionsMailType = [
  {value: 'Daily Sales', label: 'Daily Sales'},
  {value: 'Inventory Alert', label: 'Inventory Alert'},
  {value: 'Account Receivable Notification', label: 'Account Receivable Notification'},
  {value: 'Employee Contract Notification', label: 'Employee Contract Notification'},
  {value: 'Outlet Partnership Contract', label: 'Outlet Partnership Contract'},
]

const configurationScheme = Yup.object().shape({
  // tax_amount: Yup.string().nullable().default('0'),
  // service_amount: Yup.string().nullable().default('0'),
  // tax_order_number: Yup.number().nullable().default(1),
  // buffer_time: Yup.number().nullable().default(15),
  // expired_time: Yup.number().nullable().default(15),
})

type ConfigurationInitialValue = {
  tax_amount: string
  service_amount: string
  tax_order_number: number
  buffer_time: number
  expired_time: number
  guid_configuration: string
  isUpdated: boolean
  email: EmailConfiguration[]
}

const configurationInitialValue: ConfigurationInitialValue = {
  tax_amount: '0',
  service_amount: '0',
  tax_order_number: 1,
  buffer_time: 0,
  expired_time: 0,
  guid_configuration: '',
  isUpdated: false,
  email: [],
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
  const [formDynamic, setFormDynamic] = useState<FormDynamicProps[]>(initialFormDynamic)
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
    setFieldValue(
      'email',
      copyFormVariant.filter((_, ix) => ix !== index)
    )
  }

  const onChangePushmailType = (index: number) => (newValue) => {
    console.log(newValue)
    const copyVariant = [...formDynamic]
    copyVariant[index].pushmailType = newValue
    setFormDynamic(copyVariant)
    setFieldValue('email', copyVariant)
  }

  const onChangeDynamicForm =
    (index: number) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const {name, value} = event.target

      if (name === 'email') {
        const copyVariant = [...formDynamic]
        copyVariant[index].email = value
        setFormDynamic(copyVariant)
        setFieldValue('email', copyVariant)
      } else if (name === 'customField') {
        const copyVariant = [...formDynamic]
        copyVariant[index].customField = value
        setFormDynamic(copyVariant)
        setFieldValue('email', copyVariant)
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
    initialValues: configurationFormValue || configurationInitialValue,
    validateOnMount: true,
    validateOnBlur: true,
    validateOnChange: true,
    validate(values) {
      values.tax_amount = parseFloat(values.tax_amount).toFixed(2)
      values.service_amount = parseFloat(values.service_amount).toFixed(2)
    },
    onSubmit: (values) => {
      if (!id && generalInformationFormValid) {
        const GeneralInformationBody = {
          outlet_code: generalInformationFormValue.outlet_code,
          name: generalInformationFormValue.name,
          sub_brand_id: generalInformationFormValue?.sub_brand?.value,
          brand_id: generalInformationFormValue?.brand?.value,
          area: generalInformationFormValue?.area?.value,
          region_id: generalInformationFormValue?.region?.value,
          city_id: generalInformationFormValue?.city?.value,
          image_url: generalInformationFormValue.image_url,
          address: generalInformationFormValue.address,
          phone_number: generalInformationFormValue.phone_number?.toString(),
          email: generalInformationFormValue.email,
          url_website: generalInformationFormValue.url_website,
          url_instagram: generalInformationFormValue.url_instagram,
          url_tiktok: generalInformationFormValue.url_tiktok,
          description: generalInformationFormValue?.description,
        }

        createOutlet(GeneralInformationBody)
          .then((data) => {
            // navigate('/master-data/outlet/list')
            if (data?.response?.message_en?.toLowerCase() === RESP.MSG_SUCCESS) {
              if (data.response?.data) {
                if (organizationFormValid) {
                  const bodyOrganization = {
                    bank_account: organizationFormValue?.bank_account?.toString(),
                    organization_name: organizationFormValue?.organization_name?.label,
                    bank_name: organizationFormValue?.bank_name.value,
                  }

                  if (organizationFormValue.organization_name.value) {
                    const req = {
                      outlet_guid: data.response.data?.guid,
                      outlet_organization_guid: organizationFormValue.organization_name.value,
                    }
                    createJoinOutletAndOrganization(req)
                      .then((data) => {
                        console.log(data?.response?.data?.guid)
                        // navigate('/master-data/outlet/list')
                      })
                      .catch((err) => console.error(err))
                  } else {
                    createOutletOrganization(bodyOrganization)
                      .then((data) => {
                        console.log(data?.response?.data?.guid)
                        if (data?.response?.data.guid) {
                          const req = {
                            outlet_guid: id,
                            outlet_organization_guid: data?.response?.data?.guid,
                          }
                          createJoinOutletAndOrganization(req)
                            .then((data) => {
                              console.log(data?.response?.data?.guid)
                              // navigate('/master-data/outlet/list')
                            })
                            .catch((err) => console.error(err))
                        }
                      })
                      .catch((err) => console.error(err))
                  }
                }

                const createRequestBody: CreateConfigurationRequest = {
                  outlet_guid: '',
                  email: [],
                  tax_amount: '',
                  tax_order_number: 1,
                  service_amount: '',
                  buffer_time: 0,
                  expired_time: 0,
                }

                createRequestBody.outlet_guid = data.response?.data?.guid
                createRequestBody.tax_order_number = values.tax_order_number
                createRequestBody.service_amount =
                  (Number.parseFloat(values.service_amount) / 100)?.toFixed(2) ?? '0'
                createRequestBody.tax_amount =
                  (Number.parseFloat(values.tax_amount) / 100)?.toFixed(2) ?? '0'
                createRequestBody.buffer_time = values.buffer_time
                createRequestBody.expired_time = values.expired_time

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
                    // navigate('/master-data/outlet/list')
                  })
                  .catch((err) => console.error(err))

                navigate('/master-data/outlet/list')
              }
              return
            }

            toast.error(data?.response?.message_id || NETWORK_ERROR)
          })
          .catch((err) => {
            if (isAxiosError(err)) {
              toast.error(err?.response?.data?.response?.message_id || NETWORK_ERROR)
              return
            }

            toast.error(NETWORK_ERROR)
          })

        return
      }

      if (generalInformationFormValid) {
        const body = {
          outlet_code: generalInformationFormValue.outlet_code,
          name: generalInformationFormValue.name,
          area: generalInformationFormValue?.area?.value,
          region_id: generalInformationFormValue?.region?.value,
          city_id: generalInformationFormValue?.city?.value,
          image_url: generalInformationFormValue.image_url,
          address: generalInformationFormValue.address,
          phone_number: generalInformationFormValue?.phone_number?.toString(),
          email: generalInformationFormValue.email,
          url_website: generalInformationFormValue.url_website,
          url_instagram: generalInformationFormValue.url_instagram,
          url_tiktok: generalInformationFormValue.url_tiktok,
          description: generalInformationFormValue?.description,
        }
        updateOutlet(id, body)
          .then((data) => {
            if (data?.response?.message_en?.toLowerCase() === RESP.MSG_SUCCESS) {
              if (organizationFormValid) {
                const bodyOrganization = {
                  bank_account: organizationFormValue?.bank_account?.toString(),
                  organization_name: organizationFormValue?.organization_name?.label,
                  bank_name: organizationFormValue?.bank_name.value,
                }

                if (data.response?.data.outlet_organization) {
                  // Update Join Organization
                  if (organizationFormValue.organization_name.value) {
                    //Update Organization is Exist
                    updateOutletOrganization(
                      organizationFormValue.guid_outlet_organization,
                      bodyOrganization
                    )
                      .then((data) => {
                        if (data?.response?.data.guid) {
                          const req = {
                            outlet_guid: id,
                            outlet_organization_guid: data?.response?.data?.guid,
                          }
                          //Update Join Organization is Exist
                          updateJoinOutletAndOrganization(data?.response?.data?.guid, req)
                            .then((data) => {})
                            .catch((err) => console.error(err))
                        }
                      })
                      .catch((err) => console.error(err))
                  } else {
                    // Create new Organization
                    createOutletOrganization(bodyOrganization)
                      .then((data) => {
                        if (data?.response?.data.guid) {
                          const req = {
                            outlet_guid: id,
                            outlet_organization_guid: data?.response?.data?.guid,
                          }
                          //Update Join new Organization
                          updateJoinOutletAndOrganization(data?.response?.data?.guid, req)
                            .then((data) => {})
                            .catch((err) => console.error(err))
                        }
                      })
                      .catch((err) => console.error(err))
                  }
                } else {
                  if (organizationFormValue.organization_name.value) {
                    //Update Organization
                    updateOutletOrganization(
                      organizationFormValue.guid_outlet_organization,
                      bodyOrganization
                    )
                      .then((data) => {
                        if (data?.response?.data.guid) {
                          const req = {
                            outlet_guid: id,
                            outlet_organization_guid: data?.response?.data?.guid,
                          }
                          // Create new Join Organization
                          createJoinOutletAndOrganization(req)
                            .then((data) => {})
                            .catch((err) => console.error(err))
                        }
                      })
                      .catch((err) => console.error(err))
                  } else {
                    createOutletOrganization(bodyOrganization)
                      .then((data) => {
                        console.log(data?.response?.data?.guid)
                        if (data?.response?.data.guid) {
                          const req = {
                            outlet_guid: id,
                            outlet_organization_guid: data?.response?.data?.guid,
                          }
                          createJoinOutletAndOrganization(req)
                            .then((data) => {})
                            .catch((err) => console.error(err))
                        }
                      })
                      .catch((err) => console.error(err))
                  }
                }
              }

              if (configurationFormValid) {
                if (!data?.response?.data?.outlet_configuration) {
                  const createRequestBody: CreateConfigurationRequest = {
                    outlet_guid: '',
                    email: [],
                    tax_amount: '',
                    tax_order_number: 1,
                    service_amount: '',
                    buffer_time: 0,
                    expired_time: 0,
                  }

                  createRequestBody.outlet_guid = data.response?.data?.guid
                  createRequestBody.tax_order_number = configurationFormValue.tax_order_number
                  createRequestBody.service_amount =
                    (Number.parseFloat(values?.service_amount ?? 0) / 100)?.toFixed(2) ?? '0'
                  createRequestBody.tax_amount =
                    (Number.parseFloat(values?.tax_amount ?? 0) / 100)?.toFixed(2) ?? '0'
                  createRequestBody.buffer_time = configurationFormValue.buffer_time
                  createRequestBody.expired_time = configurationFormValue.expired_time

                  if (configurationFormValue.email) {
                    configurationFormValue.email.forEach((element) => {
                      const req = {
                        type: element.pushmailType?.label || '',
                        email: element.email || '',
                        custom_field: element.customField || null,
                      }
                      if (req.type) createRequestBody?.email?.push(req)
                    })
                  }

                  createOutletConfiguration(createRequestBody)
                    .then((data) => {})
                    .catch((err) => console.error(err))
                } else {
                  const updateRequestBody: UpdateConfigurationRequest = {
                    email: [],
                    tax_amount: '',
                    tax_order_number: 1,
                    service_amount: '',
                    buffer_time: 0,
                    expired_time: 0,
                  }

                  updateRequestBody.tax_order_number = values.tax_order_number
                  updateRequestBody.service_amount =
                    (Number.parseFloat(values?.service_amount ?? 0) / 100)?.toFixed(2) ?? '0'
                  updateRequestBody.tax_amount =
                    (Number.parseFloat(values?.tax_amount ?? 0) / 100)?.toFixed(2) ?? '0'
                  updateRequestBody.buffer_time = values.buffer_time
                  updateRequestBody.expired_time = values.expired_time

                  console.log(formDynamic)
                  console.log(configurationFormValue.email)
                  formDynamic.forEach((element) => {
                    if (element.pushmailType) {
                      const req = {
                        type: element.pushmailType?.label || '',
                        email: element.email || '',
                        custom_field: element.customField || null,
                      }
                      if (req.type) updateRequestBody?.email?.push(req)
                    }
                  })
                  console.log(updateRequestBody.email)
                  updateOutletConfiguration(
                    data?.response?.data?.outlet_configuration.guid,
                    updateRequestBody
                  )
                    .then((data) => {})
                    .catch((err) => console.error(err))
                }
              }

              navigate('/master-data/outlet/list')
              return
            }

            toast.error(data?.response?.message_en || NETWORK_ERROR)
          })
          .catch((err) => {
            if (isAxiosError(err)) {
              toast.error(err?.response?.data?.response?.message_id || NETWORK_ERROR)
              return
            }

            toast.error(NETWORK_ERROR)
          })
      }
    },
  })

  useEffect(() => {
    if (id && data) {
      if (!configurationFormValue) {
        setValues({
          tax_amount: ((data?.outlet_configuration?.tax_amount ?? 0) * 100)?.toString() || '0',
          service_amount:
            ((data?.outlet_configuration?.service_amount ?? 0) * 100)?.toString() || '0',
          tax_order_number: data?.outlet_configuration?.tax_order_number || 1,
          buffer_time: data?.outlet_configuration?.buffer_time || 0,
          expired_time: data?.outlet_configuration?.expired_time || 0,
          guid_configuration: data?.outlet_configuration?.guid,
          isUpdated: true,
        })
        setFormDynamic([])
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
            setFieldValue('email', data?.outlet_configuration?.email)
          })
        }
      } else {
        setValues({
          tax_amount: configurationFormValue.tax_amount,
          service_amount: configurationFormValue.service_amount,
          tax_order_number: configurationFormValue.tax_order_number,
          buffer_time: configurationFormValue.buffer_time,
          expired_time: configurationFormValue.expired_time,
          guid_configuration: configurationFormValue.guid_configuration,
          email: configurationFormValue.email,
          isUpdated: true,
        })
        setFormDynamic([])
        if (configurationFormValue.email) {
          configurationFormValue.email.forEach((element) => {
            setFormDynamic((prevValue) => [
              ...prevValue,
              {
                pushmailType: element.pushmailType,
                email: element.email,
                customField: element.customField,
              },
            ])
            setFieldValue('email', configurationFormValue.email)
          })
        }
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
      <KTCard className='py-4 mt-9 shadow-wit-2'>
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
              <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Tax (%)'
                  placeholder='Tax (%)'
                  // isValid={!Boolean(errors?.tax_amount)}
                  // errorMessage={errors?.tax_amount}
                  value={values.tax_amount}
                  onChange={handleChange('tax_amount')}
                  // onBlur={handleBlur('tax_amount')}
                  disabled={isReadOnly}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Services (%)'
                  placeholder='Services (%)'
                  // isValid={!Boolean(errors?.service_amount)}
                  // errorMessage={errors?.service_amount}
                  value={values.service_amount}
                  onChange={handleChange('service_amount')}
                  // onBlur={handleBlur('service_amount')}
                  disabled={isReadOnly}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Tax Order Number'
                  placeholder='Tax Order Number'
                  // isValid={!Boolean(errors?.tax_order_number)}
                  // errorMessage={errors?.tax_order_number}
                  value={values.tax_order_number}
                  onChange={handleChange('tax_order_number')}
                  // onBlur={handleBlur('tax_order_number')}
                  disabled={isReadOnly}
                  required={false}
                />
              </div>
              {/* <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Buffer Time'
                  placeholder='Buffer Time'
                  // isValid={!Boolean(errors?.tax_order_number)}
                  // errorMessage={errors?.tax_order_number}
                  value={values.buffer_time}
                  onChange={handleChange('buffer_time')}
                  // onBlur={handleBlur('tax_order_number')}
                  disabled={isReadOnly}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Expired Time'
                  placeholder='Expired Time'
                  // isValid={!Boolean(errors?.tax_order_number)}
                  // errorMessage={errors?.tax_order_number}
                  value={values.expired_time}
                  onChange={handleChange('expired_time')}
                  // onBlur={handleBlur('tax_order_number')}
                  disabled={isReadOnly}
                  required={false}
                />
              </div> */}
              {/* {formDynamic.map((form, ix) => (
                <div
                  key={ix}
                  data-repeater-item=''
                  className='form-group d-flex flex-wrap align-items-center gap-5 w-100 mb-10'
                >
                  <div className='w-100 w-md-300px'>
                    <label className='form-label'>Pushmail Type</label>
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
                  <div className='w-100 w-md-300px'>
                    <InputGroup
                      name='email'
                      label='Email'
                      placeholder='Email'
                      value={form.email}
                      onChange={onChangeDynamicForm(ix)}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  <div style={{flex: '1'}}>
                    <InputGroup
                      name='customField'
                      label='Custom Field'
                      placeholder='Custom Field'
                      value={form.customField}
                      onChange={onChangeDynamicForm(ix)}
                      readOnly={isReadOnly}
                      required={false}
                    />
                  </div>
                  {!isReadOnly && (
                    <button
                      type='button'
                      data-repeater-delete=''
                      disabled={!canDeleteVariant}
                      onClick={() => deleteForm(ix)}
                      className='btn btn-sm btn-icon btn-light-danger mt-6'
                    >
                      <KTIcon iconName='cross' className='fs-1' />
                    </button>
                  )}
                </div>
              ))}
              {!isReadOnly && (
                <div className='form-group'>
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
              )} */}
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
                <button type='submit' className='btn btn-primary' disabled={!isValid}>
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

export {ConfigurationFormPage}
