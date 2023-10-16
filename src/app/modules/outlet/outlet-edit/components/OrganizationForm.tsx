import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { KTCard, QUERIES, isNotEmpty } from '../../../../../_metronic/helpers'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import { initialFilterOutletOrganization } from '../../core/_models'
import {
  createJoinOutletAndOrganization,
  createOutletOrganization,
  getOutletById,
  getOutletOrganizations,
  updateJoinOutletAndOrganization,
  updateOutletOrganization,
} from '../../core/_requests'
import { useOutletForm } from '../core/OutletFormProvider'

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
  bank_account: Yup.string().nullable().default(''),
  organization_name: Yup.string().nullable().default(''),
  bank_name: Yup.string().nullable().default(''),
})

const organizationInitialValue = {
  bank_account: '',
  organization_name: '',
  bank_name: '',
}

const OrganizationFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [selectedOrganizationName, setSelectedOrganizationName] = useState<any>([])
  const [selectedBankName, setSelectedBankName] = useState<any>([])
  const [organizationList, setOrganizationList] = useState<any>([])
  const [guidOrganization, setGuidOrganization] = useState<string>('')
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
      if (!id) {
        if (guidOrganization) {
          updateOutletOrganization(guidOrganization, values)
            .then((data) => {
              console.log(data?.response?.data?.guid)
              navigate('/master-data/outlet/list')
              if (data?.response?.data.guid) {
                const req = {
                  outlet_guid: id,
                  outlet_organization_guid: data?.response?.data?.guid,
                }
                createJoinOutletAndOrganization(req)
                  .then((data) => {
                    console.log(data?.response?.data?.guid)
                    navigate('/master-data/outlet/list')
                  })
                  .catch((err) => console.error(err))
              }
            })
            .catch((err) => console.error(err))
        } else {
          createOutletOrganization(values)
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
                    navigate('/master-data/outlet/list')
                  })
                  .catch((err) => console.error(err))
              }
            })
            .catch((err) => console.error(err))
        }

        return
      }
      if (guidOrganization) {
        updateOutletOrganization(guidOrganization, values)
          .then((data) => {
            console.log(data?.response?.data?.guid)
            navigate('/master-data/outlet/list')
            if (data?.response?.data.guid) {
              const req = {
                outlet_guid: id,
                outlet_organization_guid: data?.response?.data?.guid,
              }
              updateJoinOutletAndOrganization(guidJoinOutletAndOrganization, req)
                .then((data) => {
                  console.log(data?.response?.data?.guid)
                  navigate('/master-data/outlet/list')
                })
                .catch((err) => console.error(err))
            }
          })
          .catch((err) => console.error(err))
      } else {
        createOutletOrganization(values)
          .then((data) => {
            console.log(data?.response?.data?.guid)
            if (data?.response?.data.guid) {
              const req = {
                outlet_guid: id,
                outlet_organization_guid: data?.response?.data?.guid,
              }
              updateJoinOutletAndOrganization(guidJoinOutletAndOrganization, req)
                .then((data) => {
                  console.log(data?.response?.data?.guid)
                  navigate('/master-data/outlet/list')
                })
                .catch((err) => console.error(err))
            }
          })
          .catch((err) => console.error(err))
      }
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    console.log(value)
    if (name === 'organization_name') {
      setSelectedOrganizationName(value)
      setFieldValue('organization_name', value.label || '')
      setGuidOrganization(value.value)
    } else if (name === 'bank_name') {
      setSelectedBankName(value)
      setFieldValue('bank_name', value.label || '')
    }
  }

  useEffect(() => {
    if (id && data) {
      if (data?.outlet_organization?.outlet_organization_guid) {
        setGuidOrganization(data?.outlet_organization?.outlet_organization_guid)
      }
      if (data?.outlet_organization?.guid) {
        setGuidJoinAndOrganization(data?.outlet_organization?.guid)
      }
      setValues({
        organization_name:
          data?.outlet_organization?.outlet_organization_data?.organization_name || '',
        bank_name: data?.outlet_organization?.outlet_organization_data?.bank_name || '',
        bank_account: data?.outlet_organization?.outlet_organization_data?.bank_account || '',
      })
      if (data?.outlet_organization?.outlet_organization_data?.organization_name) {
        setSelectedOrganizationName((prevs) => [
          ...prevs,
          {
            label: data?.outlet_organization?.outlet_organization_data?.organization_name,
            value: data?.outlet_organization?.outlet_organization_data?.organization_name,
          },
        ])
      }
      if (data?.outlet_organization?.outlet_organization_data?.bank_name) {
        setSelectedBankName((prevs) => [
          ...prevs,
          {
            label: data?.outlet_organization?.outlet_organization_data?.bank_name,
            value: data?.outlet_organization?.outlet_organization_data?.bank_name,
          },
        ])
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
            <h3 className='fw-bolder m-0'>Organization</h3>
          </div>
        </div>
        <div id='kt_detail_information' className='collapse show'>
          <form className='form' onSubmit={handleSubmit}>
            <div className='card-body border-top p-9'>
              <div className='row mb-6'>
                <label className='col-lg-4 col-form-label fw-bold fs-6'>Organization Name</label>
                <div className='col-lg-8 fv-row'>
                  <DropdownAsyncSelect
                    options={organizationList}
                    value={selectedOrganizationName}
                    onChange={onChangeSelected('organization_name')}
                    placeholder='Select/Create Organization Name'
                    isDisabled={isReadOnly}
                    isCreatable
                    onCreateOption={(inputValue) => {
                      const newValue = {label: inputValue, value: ''}
                      setSelectedOrganizationName(newValue)
                      setFieldValue('organization_name', inputValue || '')
                      setGuidOrganization('')
                      organizationList.push(newValue)
                    }}
                  />
                </div>
              </div>
              <div className='row mb-6'>
                <label className='col-lg-4 col-form-label fw-bold fs-6'>Bank</label>
                <div className='col-lg-8 fv-row'>
                  <DropdownSelect
                    options={optionsBank}
                    isCreatable
                    value={selectedBankName}
                    onChange={onChangeSelected('bank_name')}
                    onCreateOption={(inputValue) => {
                      const newValue = {label: inputValue, value: inputValue}
                      setSelectedBankName(newValue)
                      setValues({
                        ...values,
                        bank_name: inputValue || '',
                      })
                      optionsBank.push(newValue)
                    }}
                    placeholder='Select/Create Bank'
                    isDisabled={isReadOnly}
                  />
                </div>
              </div>
              <div className='row mb-6'>
                <label className='col-lg-4 col-form-label fw-bold fs-6'>
                  <span>Bank Account</span>
                </label>
                <div className='col-lg-8 fv-row'>
                  <InputGroup
                    placeholder='Bank Account'
                    isValid={!Boolean(errors?.bank_account)}
                    // errorMessage={touched?.bank_account ? errors?.bank_account?.toString() : ''}
                    value={values.bank_account}
                    onChange={handleChange('bank_account')}
                    onBlur={handleBlur('bank_account')}
                    readOnly={isReadOnly}
                  />
                </div>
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
        </div>
      </KTCard>
    </>
  )
}

export { OrganizationFormPage }

