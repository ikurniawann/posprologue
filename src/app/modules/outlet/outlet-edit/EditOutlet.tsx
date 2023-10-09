import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { useFormik } from 'formik'
import moment from 'moment'
import { FC, useEffect, useState } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { useQuery } from 'react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Select from 'react-select'
import * as Yup from 'yup'
import { KTCard, QUERIES, isNotEmpty, toAbsoluteUrl } from '../../../../_metronic/helpers'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { getOutletById } from '../core/_requests'

const optionsMailType = [
  {value: 'daily-sales', label: 'Daily Sales'},
  {value: 'inventory-alert', label: 'Inventory Alert'},
  {value: 'account-receivable-notification', label: 'Account Receivable Notification'},
  {value: 'employee-contract-notification', label: 'Employee Contract Notification'},
  {value: 'outlet-partnership-contract', label: 'Outlet Partnership Contract'},
]

const optionsOrganization = [
  {value: 'organization_1', label: 'Organization 1'},
  {value: 'organization_2', label: 'Organization 2'},
  {value: 'organization_3', label: 'Organization 3'},
]

const optionsArea = [
  {value: 'WIB', label: 'WIB'},
  {value: 'WITA', label: 'WITA'},
  {value: 'WIT', label: 'WIT'},
]

const optionsRegion = [
  {value: 'region_1', label: 'Region 1'},
  {value: 'region_2', label: 'Region 2'},
  {value: 'region_3', label: 'Region 3'},
]

const optionsCity = [
  {value: 'city_1', label: 'City 1'},
  {value: 'city_2', label: 'City 2'},
  {value: 'city_3', label: 'City 3'},
]

const optionsPartnerOrganization = [
  {value: 'partner_organization_1', label: 'Partner Organization 1'},
  {value: 'partner_organization_2', label: 'Partner Organization 2'},
  {value: 'partner_organization_3', label: 'Partner Organization 3'},
]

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

const outletScheme = Yup.object().shape({
  name: Yup.string().required('Nama Outlet tidak boleh kosong'),
  image_url: Yup.string().nullable().default(''),
  group_name: Yup.string().nullable().default(''),
  brand_name: Yup.string().nullable().default(''),
  area: Yup.string().nullable().default(''),
  region_name: Yup.string().nullable().default(''),
  city_name: Yup.string().nullable().default(''),
  description: Yup.string().nullable().default(''),
  address: Yup.string().nullable().default(''),
  phone_number: Yup.string().nullable().default(''),
  email: Yup.string().nullable().default(''),
  url_website: Yup.string().nullable().default(''),
  url_instagram: Yup.string().nullable().default(''),
  url_tiktok: Yup.string().nullable().default(''),
  bank_account: Yup.string().nullable().default(''),
  tax_amount: Yup.number().nullable().default(0),
  service_amount: Yup.number().nullable().default(0),
  tax_order_number: Yup.number().nullable().default(0),
  email_configuration: Yup.string().nullable().default(''),
  custom_field: Yup.string().nullable().default(''),
  organization_name: Yup.string().nullable().default(''),
  bank_name: Yup.string().nullable().default(''),
})

const outletInitialValue = {
  name: '',
  group_name: '',
  brand_name: '',
  area: '',
  region_name: '',
  city_name: '',
  image_url: '',
  description: '',
  address: '',
  phone_number: '',
  email: '',
  url_website: '',
  url_instagram: '',
  url_tiktok: '',
  bank_account: '',
  tax_amount: 0,
  service_amount: 0,
  tax_order_number: 0,
  email_configuration: '',
  custom_field: '',
  organization_name: '',
  bank_name: '',
}

const EditOutletPage: FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [selectedOrganizationName, setSelectedOrganizationName] = useState<any>([])
  const [selectedBankName, setSelectedBankName] = useState<any>([])
  const [selectedBrandName, setSelectedBrandName] = useState<any>([])
  const [selectedGroupName, setSelectedGroupName] = useState<any>([])
  const [selectedArea, setSelectedArea] = useState<any>([])
  const [selectedRegionName, setSelectedRegionName] = useState<any>([])
  const [selectedCityName, setSelectedCityName] = useState<any>([])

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

  const loadBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Group'
      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadSubBrand = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'Brand'
      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: outletScheme,
    initialValues: outletInitialValue,
    onSubmit: (values) => {
      // updateProductCategory(id, values)
      //   .then((data) => {
      //     navigate('/master-data/product/category/list')
      //   })
      //   .catch((err) => console.error(err))
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    console.log(value)
    if (name === 'organization_name') setSelectedOrganizationName(value)
    else if (name === 'bank_name') setSelectedBankName(value)
    else if (name === 'group_name') setSelectedGroupName(value)
    else if (name === 'brand_name') setSelectedBrandName(value)
    else if (name === 'area') setSelectedArea(value)
    else if (name === 'region_name') setSelectedRegionName(value)
    else if (name === 'city_name') setSelectedCityName(value)
  }

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        name: data?.name || '',
        group_name: data?.group_name || '',
        brand_name: data?.brand_name || '',
        area: data?.region?.area || '',
        region_name: data?.region?.region_name || '',
        city_name: data?.region?.city_name || '',
        image_url: data?.image_url || '',
        description: data?.description || '',
        address: data?.region?.address || '',
        phone_number: data?.phone_number || '',
        email: data?.email || '',
        url_website: data?.url_website || '',
        url_instagram: data?.url_instagram || '',
        url_tiktok: data?.url_tiktok || '',
        organization_name:
          data?.outlet_organization?.outlet_organization_data?.organization_name || '',
        bank_name: data?.outlet_organization?.outlet_organization_data?.bank_name || '',
        bank_account: data?.outlet_organization?.outlet_organization_data?.bank_account || '',
        tax_amount: data?.outlet_configuration?.tax_amount || 0,
        service_amount: data?.outlet_configuration?.service_amount || 0,
        tax_order_number: data?.outlet_configuration?.tax_order_number || 0,
        email_configuration: data?.outlet_configuration?.email || '',
        custom_field: '',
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
      if (data?.group_id) {
        setSelectedGroupName((prevs) => [
          ...prevs,
          {
            label: data?.group_name,
            value: data?.group_id,
          },
        ])
      }
      if (data?.brand_id) {
        setSelectedBrandName((prevs) => [
          ...prevs,
          {
            label: data?.brand_name,
            value: data?.brand_id,
          },
        ])
      }
      if (data?.region?.area) {
        setSelectedArea((prevs) => [
          ...prevs,
          {
            label: data?.region?.area,
            value: data?.region?.area,
          },
        ])
      }
      if (data?.region?.region_name) {
        setSelectedRegionName((prevs) => [
          ...prevs,
          {
            label: data?.region?.region_name,
            value: data?.region?.region_id,
          },
        ])
      }
      if (data?.region?.city_name) {
        setSelectedCityName((prevs) => [
          ...prevs,
          {
            label: data?.region?.city_name,
            value: data?.region?.city_id,
          },
        ])
      }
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
        <KTCard className='py-0 pt-0 ps-9 pe-9'>
          <div className='d-flex overflow-auto h-55px'>
            <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap'>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6 active'
                  data-bs-toggle='tab'
                  href='#kt_tab_general_information'
                >
                  General Information
                </a>
              </li>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_organization'
                >
                  Organization
                </a>
              </li>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_configuration'
                >
                  Configuration
                </a>
              </li>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_partnership_contract'
                >
                  Partnership Contract
                </a>
              </li>
            </ul>
          </div>
        </KTCard>
        <KTCard className='py-4 mt-9'>
          <div className='tab-content' id='myTabContent'>
            <div
              className='tab-pane fade show active'
              id='kt_tab_general_information'
              role='tabpanel'
            >
              <div
                className='card-header border-0 cursor-pointer'
                role='button'
                data-bs-toggle='collapse'
                data-bs-target='#kt_detail_information'
                aria-expanded='true'
                aria-controls='kt_detail_information'
              >
                <div className='card-title m-0'>
                  <h3 className='fw-bolder m-0'>General Information</h3>
                </div>
              </div>
              <div id='kt_detail_information' className='collapse show'>
                <form noValidate className='form'>
                  <div className='card-body border-top p-9'>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        <span className=''>Profile Picture</span>
                      </label>
                      <div className='col-lg-8'>
                        <div
                          className='image-input image-input-outline'
                          data-kt-image-input='true'
                          style={{
                            backgroundImage:
                              'url("/metronic8/demo1/assets/media/svg/files/blank-image.svg")',
                          }}
                        >
                          {/*begin::Preview existing avatar*/}
                          <img
                            src={toAbsoluteUrl(`/media/svg/files/blank-image.svg`)}
                            alt={'No Photo'}
                            className='image-input-wrapper w-125px h-125px'
                          />
                          {/*end::Preview existing avatar*/}
                          {/*begin::Label*/}
                          {!isReadOnly ? (
                            <label
                              className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                              data-kt-image-input-action='change'
                              data-bs-toggle='tooltip'
                              aria-label='Change avatar'
                              data-bs-original-title='Change avatar'
                              data-kt-initialized={1}
                            >
                              <i className='ki-duotone ki-pencil fs-7'>
                                <span className='path1' />
                                <span className='path2' />
                              </i>
                              {/*begin::Inputs*/}
                              <input type='file' name='avatar' accept='.png, .jpg, .jpeg' />
                              <input type='hidden' name='avatar_remove' />
                              {/*end::Inputs*/}
                            </label>
                          ) : (
                            <></>
                          )}
                          {/*end::Label*/}
                          {/*begin::Cancel*/}
                          <span
                            className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                            data-kt-image-input-action='cancel'
                            data-bs-toggle='tooltip'
                            aria-label='Cancel avatar'
                            data-bs-original-title='Cancel avatar'
                            data-kt-initialized={1}
                          >
                            <i className='ki-duotone ki-cross fs-2'>
                              <span className='path1' />
                              <span className='path2' />
                            </i>{' '}
                          </span>
                          {/*end::Cancel*/}
                          {/*begin::Remove*/}
                          {/* <span
                        className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                        data-kt-image-input-action='remove'
                        data-bs-toggle='tooltip'
                        aria-label='Remove avatar'
                        data-bs-original-title='Remove avatar'
                        data-kt-initialized={1}
                      >
                        <i className='ki-duotone ki-cross fs-2'>
                          <span className='path1' />
                          <span className='path2' />
                        </i>{' '}
                      </span> */}
                          {/*end::Remove*/}
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        Brand/Sub Brand
                      </label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            {isReadOnly ? (
                              <InputGroup
                                placeholder='Brand'
                                isValid={!Boolean(errors?.group_name)}
                                errorMessage={errors?.group_name}
                                value={values.group_name}
                                onChange={handleChange('group_name')}
                                onBlur={handleBlur('group_name')}
                                readOnly={isReadOnly}
                              />
                            ) : (
                              <DropdownAsyncSelect
                                loadOptions={loadBrand}
                                value={selectedGroupName}
                                onChange={onChangeSelected('group_name')}
                                placeholder='Select Brand'
                              />
                            )}
                          </div>
                          <div className='col-lg-6 fv-row'>
                            {isReadOnly ? (
                              <InputGroup
                                placeholder='Sub Brand'
                                isValid={!Boolean(errors?.brand_name)}
                                errorMessage={errors?.brand_name}
                                value={values.brand_name}
                                onChange={handleChange('brand_name')}
                                onBlur={handleBlur('brand_name')}
                                readOnly={isReadOnly}
                              />
                            ) : (
                              <DropdownAsyncSelect
                                loadOptions={loadSubBrand}
                                value={selectedBrandName}
                                onChange={onChangeSelected('brand_name')}
                                placeholder='Select Sub Brand'
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>Area</label>
                      <div className='col-lg-8 fv-row'>
                        {isReadOnly ? (
                          <InputGroup
                            placeholder='Area'
                            isValid={!Boolean(errors?.area)}
                            errorMessage={errors?.area}
                            value={values.area}
                            onChange={handleChange('area')}
                            onBlur={handleBlur('area')}
                            readOnly={isReadOnly}
                          />
                        ) : (
                          <DropdownSelect
                            options={optionsArea}
                            isCreatable
                            value={selectedArea}
                            onChange={onChangeSelected('area')}
                            placeholder='Select Area'
                          />
                        )}
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        Region
                      </label>
                      <div className='col-lg-8 fv-row'>
                        {isReadOnly ? (
                          <InputGroup
                            placeholder='Region'
                            isValid={!Boolean(errors?.region_name)}
                            errorMessage={errors?.region_name}
                            value={values.region_name}
                            onChange={handleChange('region_name')}
                            onBlur={handleBlur('region_name')}
                            readOnly={isReadOnly}
                          />
                        ) : (
                          <DropdownSelect
                            options={optionsRegion}
                            isCreatable
                            value={selectedRegionName}
                            onChange={onChangeSelected('region_name')}
                            placeholder='Select Region'
                          />
                        )}
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>City</label>
                      <div className='col-lg-8 fv-row'>
                        {isReadOnly ? (
                          <InputGroup
                            placeholder='City'
                            isValid={!Boolean(errors?.city_name)}
                            errorMessage={errors?.city_name}
                            value={values.city_name}
                            onChange={handleChange('city_name')}
                            onBlur={handleBlur('city_name')}
                            readOnly={isReadOnly}
                          />
                        ) : (
                          <DropdownSelect
                            options={optionsCity}
                            isCreatable
                            value={selectedCityName}
                            onChange={onChangeSelected('city_name')}
                            placeholder='Select City'
                          />
                        )}
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        <span>Outlet Name</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <InputGroup
                          placeholder='Outlet Name'
                          isValid={!Boolean(errors?.name)}
                          errorMessage={errors?.name}
                          value={values.name}
                          onChange={handleChange('name')}
                          onBlur={handleBlur('name')}
                          readOnly={isReadOnly}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Address</label>
                      <div className='col-lg-8 fv-row'>
                        <InputGroup
                          placeholder='Address'
                          isValid={!Boolean(errors?.address)}
                          errorMessage={errors?.address}
                          value={values.address}
                          onChange={handleChange('address')}
                          onBlur={handleBlur('address')}
                          readOnly={isReadOnly}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Phone Number</label>
                      <div className='col-lg-8 fv-row'>
                        <InputGroup
                          placeholder='Phone Number'
                          isValid={!Boolean(errors?.phone_number)}
                          errorMessage={errors?.phone_number}
                          value={values.phone_number}
                          onChange={handleChange('phone_number')}
                          onBlur={handleBlur('phone_number')}
                          readOnly={isReadOnly}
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
                          isValid={!Boolean(errors?.email)}
                          errorMessage={errors?.email}
                          value={values.email}
                          onChange={handleChange('email')}
                          onBlur={handleBlur('email')}
                          readOnly={isReadOnly}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Url Website</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <InputGroup
                          placeholder='Url Website'
                          isValid={!Boolean(errors?.url_website)}
                          errorMessage={errors?.url_website}
                          value={values.url_website}
                          onChange={handleChange('url_website')}
                          onBlur={handleBlur('url_website')}
                          readOnly={isReadOnly}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Url Instagram</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <InputGroup
                          placeholder='Url Instagram'
                          isValid={!Boolean(errors?.url_instagram)}
                          errorMessage={errors?.url_instagram}
                          value={values.url_instagram}
                          onChange={handleChange('url_instagram')}
                          onBlur={handleBlur('url_instagram')}
                          readOnly={isReadOnly}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Url Tiktok</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <InputGroup
                          placeholder='Url Tiktok'
                          isValid={!Boolean(errors?.url_tiktok)}
                          errorMessage={errors?.url_tiktok}
                          value={values.url_tiktok}
                          onChange={handleChange('url_tiktok')}
                          onBlur={handleBlur('url_tiktok')}
                          readOnly={isReadOnly}
                        />
                      </div>
                    </div>
                  </div>
                  {!isReadOnly && (
                    <div className='card-footer d-flex justify-content-end py-6 px-9'>
                      <Link to='#' className='link-primary'>
                        <button type='submit' className='btn btn-primary'>
                          Save
                        </button>
                      </Link>
                    </div>
                  )}
                </form>
              </div>
            </div>
            <div className='tab-pane fade' id='kt_tab_organization' role='tabpanel'>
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
                <form noValidate className='form'>
                  <div className='card-body border-top p-9'>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        Organization Name
                      </label>
                      <div className='col-lg-8 fv-row'>
                        {isReadOnly ? (
                          <InputGroup
                            placeholder='Organization Name'
                            isValid={!Boolean(errors?.organization_name)}
                            errorMessage={errors?.organization_name}
                            value={values.organization_name}
                            onChange={handleChange('organization_name')}
                            onBlur={handleBlur('organization_name')}
                            readOnly={isReadOnly}
                          />
                        ) : (
                          <DropdownSelect
                            options={optionsOrganization}
                            isCreatable
                            value={selectedOrganizationName}
                            onChange={onChangeSelected('organization_name')}
                            onCreateOption={(inputValue) => {
                              const newValue = {label: inputValue, value: inputValue}
                              setSelectedOrganizationName(newValue)
                              // setSelectedOrganizationName((prevs) => [
                              //   ...prevs,
                              //   {label: inputValue, value: ''},
                              // ])
                              optionsOrganization.push(newValue)
                            }}
                            placeholder='Select/Create Organization Name'
                          />
                        )}
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Bank</label>
                      <div className='col-lg-8 fv-row'>
                        {isReadOnly ? (
                          <InputGroup
                            placeholder='Bank'
                            isValid={!Boolean(errors?.bank_name)}
                            errorMessage={errors?.bank_name}
                            value={values.bank_name}
                            onChange={handleChange('bank_name')}
                            onBlur={handleBlur('bank_name')}
                            readOnly={isReadOnly}
                          />
                        ) : (
                          <DropdownSelect
                            options={optionsBank}
                            isCreatable
                            value={selectedBankName}
                            onChange={onChangeSelected('bank_name')}
                            onCreateOption={(inputValue) => {
                              const newValue = {label: inputValue, value: inputValue}
                              setSelectedBankName(newValue)
                              // setSelectedOrganizationName((prevs) => [
                              //   ...prevs,
                              //   {label: inputValue, value: ''},
                              // ])
                              optionsOrganization.push(newValue)
                            }}
                            placeholder='Select/Create Bank'
                          />
                        )}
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
                          errorMessage={errors?.bank_account}
                          value={values.bank_account}
                          onChange={handleChange('bank_account')}
                          onBlur={handleBlur('bank_account')}
                          readOnly={isReadOnly}
                        />
                      </div>
                    </div>
                  </div>
                  {!isReadOnly && (
                    <div className='card-footer d-flex justify-content-end py-6 px-9'>
                      <Link to='#' className='link-primary'>
                        <button type='submit' className='btn btn-primary'>
                          Save
                        </button>
                      </Link>
                    </div>
                  )}
                </form>
              </div>
            </div>
            <div className='tab-pane fade' id='kt_tab_configuration' role='tabpanel'>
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
                <form noValidate className='form'>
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
                        <Select
                          isDisabled={isReadOnly}
                          defaultValue={{value: 'daily-sales', label: 'Daily Sales'}}
                          options={optionsMailType}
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
                  </div>
                  {!isReadOnly && (
                    <div className='card-footer d-flex justify-content-end py-6 px-9'>
                      <Link to='#' className='link-primary'>
                        <button type='submit' className='btn btn-primary'>
                          Save
                        </button>
                      </Link>
                    </div>
                  )}
                </form>
              </div>
            </div>
            <div className='tab-pane fade' id='kt_tab_partnership_contract' role='tabpanel'>
              <div
                className='card-header border-0 cursor-pointer'
                role='button'
                data-bs-toggle='collapse'
                data-bs-target='#kt_detail_information'
                aria-expanded='true'
                aria-controls='kt_detail_information'
              >
                <div className='card-title m-0'>
                  <h3 className='fw-bolder m-0'>Partnership Contract</h3>
                </div>
              </div>
              <div id='kt_detail_information' className='collapse show'>
                <form noValidate className='form'>
                  <div className='card-body border-top p-9'>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                        <span className=''>Partner Organization</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <Select
                          isDisabled={isReadOnly}
                          defaultValue={{
                            value: 'partner_organization_1',
                            label: 'Partner Organization 1',
                          }}
                          options={optionsPartnerOrganization}
                          placeholder='Select Partner Organization'
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                        Start / End Date
                      </label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            <DateRangePicker
                              initialSettings={{
                                singleDatePicker: true,
                                showDropdowns: true,
                                startDate: moment().format('MM/dd/yyyy'),
                              }}
                              onCallback={(start) => {
                                // setForm({...form, booking_date: start})
                              }}
                            >
                              <div className='d-flex align-items-center position-relative w-100'>
                                <input
                                  type='text'
                                  id='book_date'
                                  className='form-control w-100 pe-10'
                                  placeholder={'Start Date'}
                                  defaultValue={moment().format('yyyy-MM-DD')}
                                  // value={form.booking_date?.format('DD MMMM yyyy')}
                                  readOnly
                                />
                                <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                              </div>
                            </DateRangePicker>
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <DateRangePicker
                              initialSettings={{
                                singleDatePicker: true,
                                showDropdowns: true,
                                startDate: moment().format('MM/dd/yyyy'),
                              }}
                              onCallback={(start) => {
                                // setForm({...form, booking_date: start})
                              }}
                            >
                              <div className='d-flex align-items-center position-relative w-100'>
                                <input
                                  type='text'
                                  id='book_date'
                                  className='form-control w-100 pe-10'
                                  placeholder={'End Date'}
                                  defaultValue={moment().format('yyyy-MM-DD')}
                                  // value={form.booking_date?.format('DD MMMM yyyy')}
                                  readOnly
                                />
                                <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                              </div>
                            </DateRangePicker>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                        Outlet / Partner Profit Sharing (%)
                      </label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='number'
                              step='0.01'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Outlet Profit Sharing'
                              defaultValue={0.4}
                              name='fName'
                              readOnly={isReadOnly}
                            />
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='number'
                              step='0.01'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Partner Profit Sharing'
                              defaultValue={0.4}
                              name='fName'
                              readOnly={isReadOnly}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                        Outlet / Partner Service Charge Sharing (%)
                      </label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='number'
                              step='0.01'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Outlet Service Charge Sharing'
                              name='fName'
                              defaultValue={0.4}
                              readOnly={isReadOnly}
                            />
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='number'
                              step='0.01'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Partner Service Charge Sharing'
                              name='fName'
                              defaultValue={0.4}
                              readOnly={isReadOnly}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                        Signed By
                      </label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Full Name'
                              name='fName'
                              defaultValue={'Jhon Doe'}
                              readOnly={isReadOnly}
                            />
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Position'
                              name='fName'
                              defaultValue={'Director of Operation'}
                              readOnly={isReadOnly}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Remarks</label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-12 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Remarks'
                              name='fName'
                              defaultValue={'Lorem Ipsum'}
                              readOnly={isReadOnly}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Upload CV</label>
                      <div className='col-lg-8'>
                        <div
                          className='image-input image-input-outline'
                          data-kt-image-input='true'
                          style={{
                            backgroundImage:
                              'url("/metronic8/demo1/assets/media/svg/avatars/blank.svg")',
                          }}
                        >
                          {/*begin::Preview existing avatar*/}
                          <img
                            src={toAbsoluteUrl(`/media/svg/files/pdf.svg`)}
                            alt={'No Photo'}
                            className='image-input-wrapper w-125px h-125px'
                          />
                          {/*end::Preview existing avatar*/}
                          {/*begin::Label*/}
                          {!isReadOnly ? (
                            <label
                              className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                              data-kt-image-input-action='change'
                              data-bs-toggle='tooltip'
                              aria-label='Change avatar'
                              data-bs-original-title='Change avatar'
                              data-kt-initialized={1}
                            >
                              <i className='ki-duotone ki-pencil fs-7'>
                                <span className='path1' />
                                <span className='path2' />
                              </i>
                              {/*begin::Inputs*/}
                              <input type='file' name='avatar' accept='.png, .jpg, .jpeg' />
                              <input type='hidden' name='avatar_remove' />
                              {/*end::Inputs*/}
                            </label>
                          ) : (
                            <></>
                          )}
                          {/*end::Label*/}
                          {/*begin::Cancel*/}
                          <span
                            className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                            data-kt-image-input-action='cancel'
                            data-bs-toggle='tooltip'
                            aria-label='Cancel avatar'
                            data-bs-original-title='Cancel avatar'
                            data-kt-initialized={1}
                          >
                            <i className='ki-duotone ki-cross fs-2'>
                              <span className='path1' />
                              <span className='path2' />
                            </i>{' '}
                          </span>
                          {/*end::Cancel*/}
                          {/*begin::Remove*/}
                          {/* <span
                        className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                        data-kt-image-input-action='remove'
                        data-bs-toggle='tooltip'
                        aria-label='Remove avatar'
                        data-bs-original-title='Remove avatar'
                        data-kt-initialized={1}
                      >
                        <i className='ki-duotone ki-cross fs-2'>
                          <span className='path1' />
                          <span className='path2' />
                        </i>{' '}
                      </span> */}
                          {/*end::Remove*/}
                        </div>
                      </div>
                    </div>
                  </div>
                  {!isReadOnly && (
                    <div className='card-footer d-flex justify-content-end py-6 px-9'>
                      <Link to='#' className='link-primary'>
                        <button type='submit' className='btn btn-primary'>
                          Save
                        </button>
                      </Link>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const EditOutletWrapper: FC = () => {
  const {id} = useParams() // Access the user ID from the URL
  return (
    <>
      <EditOutletPage />
    </>
  )
}

export default EditOutletWrapper
