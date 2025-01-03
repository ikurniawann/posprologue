import {CreatableDropdownSelect} from '@/_metronic/partials/content/dropdown-select/CreatableDropdownSelect'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useFormik} from 'formik'
import {useEffect, useState} from 'react'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {KTCard, isNotEmpty} from '../../../../../_metronic/helpers'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import {
  CreateConfigurationRequest,
  UpdateConfigurationRequest,
  initialCreateOutletConfiguration,
  initialFilterOutletOrganization,
  initialUpdateOutletConfiguration,
} from '../../core/_models'
import {
  createJoinOutletAndOrganization,
  createOutlet,
  createOutletConfiguration,
  createOutletOrganization,
  getOutletOrganizations,
  updateJoinOutletAndOrganization,
  updateOutlet,
  updateOutletConfiguration,
  updateOutletOrganization,
} from '../../core/_requests'
import {useOutletForm} from '../core/OutletFormProvider'
import {isAxiosError} from 'axios'
import {toast} from 'react-toastify'
import {NETWORK_ERROR, RESP} from '@/_metronic/helpers/network/network-consts'

const optionsBank = [
  {value: 'Bank Mandiri', label: 'Bank Mandiri'},
  {value: 'Bank Negara Indonesia (BNI)', label: 'Bank Negara Indonesia (BNI)'},
  {value: 'Bank Central Asia (BCA)', label: 'Bank Central Asia (BCA)'},
  {value: 'Bank Rakyat Indonesia (BRI)', label: 'Bank Rakyat Indonesia (BRI)'},
  {value: 'Bank Tabungan Negara (BTN)', label: 'Bank Tabungan Negara (BTN)'},
  {value: 'CIMB Niaga', label: 'CIMB Niaga'},
  {value: 'Bank Danamon', label: 'Bank Danamon'},
  {value: 'Bank Permata', label: 'Bank Permata'},
  {value: 'Bank Panin', label: 'Bank Panin'},
  {value: 'Bank Mega', label: 'Bank Mega'},
  {value: 'Bank OCBC NISP', label: 'Bank OCBC NISP'},
  {value: 'Bank Maybank Indonesia', label: 'Bank Maybank Indonesia'},
  {value: 'Bank BTPN', label: 'Bank BTPN'},
  {value: 'Bank Bukopin', label: 'Bank Bukopin'},
  {value: 'Bank Syariah Mandiri', label: 'Bank Syariah Mandiri'},
  {value: 'Bank Victoria International', label: 'Bank Victoria International'},
  {value: 'Bank Mestika Dharma', label: 'Bank Mestika Dharma'},
  {value: 'Bank Sinarmas', label: 'Bank Sinarmas'},
  {value: 'Bank Jatim', label: 'Bank Jatim'},
  {value: 'Bank DKI', label: 'Bank DKI'},
  {value: 'Bank Kaltimtara', label: 'Bank Kaltimtara'},
  {value: 'Bank Lampung', label: 'Bank Lampung'},
  {value: 'Bank Sulselbar', label: 'Bank Sulselbar'},
  {value: 'Bank Kalteng', label: 'Bank Kalteng'},
  {value: 'Bank Papua', label: 'Bank Papua'},
  {value: 'Bank BJB', label: 'Bank BJB'},
  {value: 'Bank Sumsel Babel', label: 'Bank Sumsel Babel'},
  {value: 'Bank Jateng', label: 'Bank Jateng'},
  {value: 'Bank Kalbar', label: 'Bank Kalbar'},
  {value: 'Bank Kalsel', label: 'Bank Kalsel'},
  {value: 'Bank DIY', label: 'Bank DIY'},
  {value: 'Bank Kaltara', label: 'Bank Kaltara'},
  {value: 'Bank SulutGo', label: 'Bank SulutGo'},
  {value: 'Bank Sultra', label: 'Bank Sultra'},
  {value: 'Bank NTB', label: 'Bank NTB'},
  {value: 'Bank NTT', label: 'Bank NTT'},
  {value: 'Bank Maluku Malut', label: 'Bank Maluku Malut'},
  {value: 'Bank Aceh', label: 'Bank Aceh'},
  {value: 'Bank Nagari', label: 'Bank Nagari'},
  {value: 'Bank Jambi', label: 'Bank Jambi'},
  {value: 'Bank Bengkulu', label: 'Bank Bengkulu'},
  {value: 'Bank Lampung', label: 'Bank Lampung'},
  {value: 'Bank Papua Barat', label: 'Bank Papua Barat'},
  {value: 'Bank Sulawesi Tenggara', label: 'Bank Sulawesi Tenggara'},
  {value: 'Bank Kaltara', label: 'Bank Kaltara'},
  {value: 'Bank Daerah Bali', label: 'Bank Daerah Bali'},
  {value: 'Bank Bengkalis', label: 'Bank Bengkalis'},
  {value: 'Bank Jago', label: 'Bank Jago'},
]

const organizationScheme = Yup.object().shape({
  bank_name: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .default(null),
  organization_name: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .default(null),
  bank_account: Yup.string().nullable().default('0'),
})

type OrganizationInitialValue = {
  bank_account: any
  organization_name: any
  bank_name: string
  guid_outlet_organization: string
  isUpdated: boolean
}

const organizationInitialValue: OrganizationInitialValue = {
  bank_account: null,
  organization_name: null,
  bank_name: '',
  guid_outlet_organization: '',
  isUpdated: false,
}

const OrganizationFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [organizationList, setOrganizationList] = useState<any>([])
  const [guidJoinOutletAndOrganization, setGuidJoinAndOrganization] = useState<string>('')

  const {
    updateOrganizationFormValid,
    updateOrganizationFormValue,
    generalInformationFormValue,
    generalInformationFormValid,
    organizationFormValue,
    organizationFormValid,
    configurationFormValue,
    configurationFormValid,
  } = useOutletForm()
  const {data, refetch} = useDetailResponse()

  const loadOutletOrganization = async () => {
    try {
      const requestBody = initialFilterOutletOrganization
      const data = await getOutletOrganizations(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.organization_name,
      }))
      setOrganizationList(options)

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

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
    validationSchema: organizationScheme,
    initialValues: organizationFormValue || organizationInitialValue,
    validateOnMount: false,
    validateOnBlur: true,
    onSubmit: (values) => {
      const body = {
        bank_account: values?.bank_account || '',
        organization_name: values?.organization_name?.label || '',
        bank_name: values?.bank_name.value || '',
      }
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
          phone_number: generalInformationFormValue.phone_number.toString(),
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
                if (values.organization_name.value) {
                  const req = {
                    outlet_guid: data.response.data?.guid,
                    outlet_organization_guid: values.organization_name.value,
                  }
                  createJoinOutletAndOrganization(req)
                    .then((data) => {
                      console.log(data?.response?.data?.guid)
                      // navigate('/master-data/outlet/outlets/list')
                    })
                    .catch((err) => console.error(err))
                } else {
                  createOutletOrganization(body)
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
                            // navigate('/master-data/outlet/outlets/list')
                          })
                          .catch((err) => console.error(err))
                      }
                    })
                    .catch((err) => console.error(err))
                }

                if (configurationFormValid) {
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
                  (Number.parseFloat(configurationFormValue.service_amount) / 100)?.toFixed(2) ?? '0'
                createRequestBody.tax_amount =
                  (Number.parseFloat(configurationFormValue.tax_amount) / 100)?.toFixed(2) ?? '0'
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

                  console.log(createRequestBody)

                  createOutletConfiguration(createRequestBody)
                    .then((data) => {
                      // navigate('/master-data/outlet/outlets/list')
                    })
                    .catch((err) => console.error(err))
                }

                navigate('/master-data/outlet/list')
              }
              return
            }

            toast.error(data?.response?.message_id || NETWORK_ERROR)
          })
          .catch((err) => {
            if (isAxiosError(err)) {
              // toast.error(err?.response?.data?)
              toast.error(err.response?.data?.response?.message_id || NETWORK_ERROR)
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
          phone_number: generalInformationFormValue.phone_number?.toString() || '',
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
                  bank_account: organizationFormValue?.bank_account || '',
                  organization_name: organizationFormValue?.organization_name?.label || '',
                  bank_name: organizationFormValue?.bank_name.value || '',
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
                  (Number.parseFloat(configurationFormValue.service_amount) / 100)?.toFixed(2) ?? '0'
                createRequestBody.tax_amount =
                  (Number.parseFloat(configurationFormValue.tax_amount) / 100)?.toFixed(2) ?? '0'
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

                  console.log(createRequestBody)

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

                  updateRequestBody.tax_order_number = configurationFormValue.tax_order_number
                  updateRequestBody.service_amount =
                  (Number.parseFloat(configurationFormValue.service_amount) / 100)?.toFixed(2) ?? '0'
                  updateRequestBody.tax_amount =
                  (Number.parseFloat(configurationFormValue.tax_amount) / 100)?.toFixed(2) ?? '0'
                  updateRequestBody.buffer_time = configurationFormValue.buffer_time
                  updateRequestBody.expired_time = configurationFormValue.expired_time

                  if (configurationFormValue.email) {
                    configurationFormValue.email.forEach((element) => {
                      if (element.pushmailType) {
                        const req = {
                          type: element.pushmailType?.label || '',
                          email: element.email || '',
                          custom_field: element.customField || null,
                        }
                        updateRequestBody?.email?.push(req)
                      }
                    })
                  }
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

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'organization_name') {
      setFieldValue('organization_name', value)
      setFieldValue('guid_outlet_organization', value.value)
    } else if (name === 'bank_name') {
      setFieldValue('bank_name', value)
    }
  }

  useEffect(() => {
    if (id && data) {
      if (data?.outlet_organization?.guid) {
        setGuidJoinAndOrganization(data?.outlet_organization?.guid)
      }
      if (!organizationFormValue) {
        setValues({
          organization_name: {
            value: data?.outlet_organization?.outlet_organization_data?.guid,
            label: data?.outlet_organization?.outlet_organization_data?.organization_name,
          },
          bank_name: {
            value: data?.outlet_organization?.outlet_organization_data?.bank_name,
            label: data?.outlet_organization?.outlet_organization_data?.bank_name,
          },
          bank_account: data?.outlet_organization?.outlet_organization_data?.bank_account,
          guid_outlet_organization: data?.outlet_organization?.outlet_organization_guid,
          isUpdated: true,
        })
      } else {
        setValues({
          organization_name: organizationFormValue.organization_name,
          bank_name: organizationFormValue.bank_name,
          bank_account: organizationFormValue.bank_account,
          guid_outlet_organization: organizationFormValue.guid_outlet_organization,
          isUpdated: true,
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
    loadOutletOrganization()
  }, [])

  useEffect(() => {
    updateOrganizationFormValid(isValid)
    updateOrganizationFormValue(values)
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
            <h3 className='fw-bolder m-0'>Organization</h3>
          </div>
        </div>
        <div id='kt_detail_information' className='collapse show'>
          <form className='form' onSubmit={handleSubmit}>
            <div className='card-body border-top p-9'>
              <div className='col-12 mb-10'>
                <label className='form-label'>Organization Name</label>
                <DropdownAsyncSelect
                  options={organizationList}
                  value={values.organization_name}
                  onChange={onChangeSelected('organization_name')}
                  placeholder='Select/Create Organization Name'
                  isDisabled={isReadOnly}
                  isCreatable
                  onCreateOption={(inputValue) => {
                    const newValue = {label: inputValue, value: ''}
                    setFieldValue('organization_name', newValue)
                    setFieldValue('guid_outlet_organization', '')
                    organizationList.push(newValue)
                  }}
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='form-label'>Bank</label>
                <CreatableDropdownSelect
                  options={optionsBank}
                  value={values.bank_name}
                  onChange={onChangeSelected('bank_name')}
                  onCreateOption={(inputValue) => {
                    const newValue = {label: inputValue, value: inputValue}
                    setFieldValue('bank_name', newValue)
                    optionsBank.push(newValue)
                  }}
                  placeholder='Select/Create Bank'
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-12'>
                <InputGroup
                  type='number'
                  label='Bank Account'
                  placeholder='Bank Account'
                  isValid={!Boolean(errors?.bank_account)}
                  errorMessage={touched?.bank_account ? errors?.bank_account?.toString() : ''}
                  value={values.bank_account}
                  onChange={handleChange('bank_account')}
                  onBlur={handleBlur('bank_account')}
                  disabled={isReadOnly}
                  required={false}
                />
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

export {OrganizationFormPage}
