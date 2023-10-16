import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { initialFilterCity } from '@/app/core/commons/city/_models'
import { getCity } from '@/app/core/commons/city/_requests'
import { initialFilterProvince } from '@/app/core/commons/province/_models'
import { getProvince } from '@/app/core/commons/province/_requests'
import { initialFilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import * as Yup from 'yup'
import { KTCard, isNotEmpty, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import { createOutlet, updateOutlet } from '../../core/_requests'
import { useOutletForm } from '../core/OutletFormProvider'

const generalInformationScheme = Yup.object().shape({
  name: Yup.string().required('Nama Outlet tidak boleh kosong'),
  image_url: Yup.string().nullable().default(''),
  sub_brand_id: Yup.string().required('Brand tidak boleh kosong'),
  brand_id: Yup.string().required('Brand tidak boleh kosong'),
  area: Yup.string().required('Area tidak boleh kosong'),
  region_id: Yup.string().required('Region tidak boleh kosong'),
  city_id: Yup.string().required('City tidak boleh kosong'),
  address: Yup.string().nullable().default(''),
  phone_number: Yup.string().nullable().default(''),
  email: Yup.string().nullable().default(''),
  url_website: Yup.string().nullable().default(''),
  url_instagram: Yup.string().nullable().default(''),
  url_tiktok: Yup.string().nullable().default(''),
})

const generalInformationInitialValue = {
  outlet_code: '',
  name: '',
  sub_brand_id: '',
  brand_id: '',
  area: '',
  region_id: '',
  city_id: '',
  image_url: '',
  address: '',
  phone_number: '',
  email: '',
  url_website: '',
  url_instagram: '',
  url_tiktok: '',
}

const optionsArea = [
  {value: 'WIB', label: 'WIB'},
  {value: 'WITA', label: 'WITA'},
  {value: 'WIT', label: 'WIT'},
]

const GeneralInformationFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [selectedBrandName, setSelectedBrandName] = useState<any>([])
  const [selectedSubBrandName, setSelectedSubBrandName] = useState<any>([])
  const [selectedArea, setSelectedArea] = useState<any>([])
  const [selectedRegionName, setSelectedRegionName] = useState<any>([])
  const [selectedCityName, setSelectedCityName] = useState<any>([])
  const [cityRequest, setCityRequest] = useState({
    set_provinsi_id: false,
    provinsi_id: '',
    set_city_id: false,
    city_id: '',
  })
  const {
    updateGeneralInformationFormValid,
    updateGeneralInformationFormValue,
    generalInformationFormValue,
    generalInformationFormValid,
    organizationFormValue,
    organizationFormValid,
    configurationFormValue,
    configurationFormValid,
  } = useOutletForm()
  const {data, refetch} = useDetailResponse()

  const loadProvince = async (inputValue: any) => {
    try {
      const requestBody = initialFilterProvince
      requestBody!.filter!.set_provinsi_id = inputValue !== ''
      requestBody!.filter!.provinsi_id = inputValue
      const data = await getProvince(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.provinsi_id,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadCity = async (inputValue: any) => {
    try {
      const requestBody = initialFilterCity
      requestBody!.filter! = cityRequest
      const data = await getCity(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.city_id,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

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
    validationSchema: generalInformationScheme,
    initialValues: generalInformationFormValue || generalInformationInitialValue,
    validateOnMount: false,
    validateOnBlur: true,
    onSubmit: (values) => {
      if (!id) {
        createOutlet(values)
          .then((data) => {
            navigate('/master-data/outlet/list')
          })
          .catch((err) => console.error(err))
        return
      }
      updateOutlet(id, values)
        .then((data) => {
          navigate('/master-data/outlet/list')
        })
        .catch((err) => console.error(err))
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'brand_id') {
      setSelectedBrandName(value)
      setFieldValue('brand_id', value.value || '')
    } else if (name === 'sub_brand_id') {
      setSelectedSubBrandName(value)
      setFieldValue('sub_brand_id', value.value || '')
    } else if (name === 'area') {
      setSelectedArea(value)
      setFieldValue('area', value.value || '')
    } else if (name === 'region_id') {
      setSelectedRegionName(value)
      setCityRequest({
        ...cityRequest,
        set_provinsi_id: value.value !== 'undefined',
        provinsi_id: value.value,
      })
      setSelectedCityName('')
      setFieldValue('city_id', '')
      setFieldValue('region_id', value.value || '')
    } else if (name === 'city_id') {
      setSelectedCityName(value)
      setFieldValue('city_id', value.value || '')
    }
  }

  useEffect(() => {
    updateGeneralInformationFormValid(isValid)
    updateGeneralInformationFormValue(values)
  }, [values, isValid])

  useEffect(() => {
    if (id && data) {
      setValues({
        outlet_code: data?.outlet_code || '',
        name: data?.name || '',
        brand_id: data?.group_id || '',
        sub_brand_id: data?.brand_id || '',
        area: data?.region?.area || '',
        region_id: data?.region?.region_id || '',
        city_id: data?.region?.city_id || '',
        image_url: data?.image_url || '',
        address: data?.region?.address || '',
        phone_number: data?.phone_number || '',
        email: data?.email || '',
        url_website: data?.url_website || '',
        url_instagram: data?.url_instagram || '',
        url_tiktok: data?.url_tiktok || '',
      })
      if (data?.group_id) {
        setSelectedBrandName((prevs) => [
          ...prevs,
          {
            label: data?.group_name,
            value: data?.group_id,
          },
        ])
      }
      if (data?.brand_id) {
        setSelectedSubBrandName((prevs) => [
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
      if (data?.region?.region_id) {
        setSelectedRegionName((prevs) => [
          ...prevs,
          {
            label: data?.region?.region_name,
            value: data?.region?.region_id,
          },
        ])
        setCityRequest({
          ...cityRequest,
          set_provinsi_id: data?.region?.region_id !== '',
          provinsi_id: data?.region?.region_id,
        })
      }
      if (data?.region?.city_id) {
        setSelectedCityName((prevs) => [
          ...prevs,
          {
            label: data?.region?.city_name,
            value: data?.region?.city_id,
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
            <h3 className='fw-bolder m-0'>General Information</h3>
          </div>
        </div>
        <div id='kt_detail_information' className='collapse show'>
          <form className='form' onSubmit={handleSubmit}>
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
                    {!isReadOnly ? (
                      <span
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
                      </span>
                    ) : (
                      <></>
                    )}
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
                      <DropdownAsyncSelect
                        loadOptions={loadBrand}
                        value={selectedBrandName}
                        onChange={onChangeSelected('brand_id')}
                        placeholder='Select Brand'
                        onBlur={handleBlur('brand_id')}
                        isDisabled={isReadOnly}
                      />
                      {touched.brand_id && errors?.brand_id && (
                        <span className='text-danger mt-2'>{errors?.brand_id?.toString()}</span>
                      )}
                    </div>
                    <div className='col-lg-6 fv-row'>
                      <DropdownAsyncSelect
                        loadOptions={loadSubBrand}
                        value={selectedSubBrandName}
                        onChange={onChangeSelected('sub_brand_id')}
                        placeholder='Select Sub Brand'
                        onBlur={handleBlur('sub_brand_id')}
                        isDisabled={isReadOnly}
                      />
                      {touched.sub_brand_id && errors?.sub_brand_id && (
                        <span className='text-danger mt-2'>{errors?.sub_brand_id?.toString()}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className='row mb-6'>
                <label className='col-lg-4 col-form-label fw-bold fs-6 required'>Area</label>
                <div className='col-lg-8 fv-row'>
                  <DropdownSelect
                    options={optionsArea}
                    isCreatable
                    value={selectedArea}
                    onChange={onChangeSelected('area')}
                    placeholder='Select Area'
                    onBlur={handleBlur('area')}
                    isDisabled={isReadOnly}
                  />
                  {touched.area && errors?.area && (
                    <span className='text-danger mt-2'>{errors?.area?.toString()}</span>
                  )}
                </div>
              </div>
              <div className='row mb-6'>
                <label className='col-lg-4 col-form-label fw-bold fs-6 required'>Region</label>
                <div className='col-lg-8 fv-row'>
                  <DropdownAsyncSelect
                    loadOptions={loadProvince}
                    value={selectedRegionName}
                    onChange={onChangeSelected('region_id')}
                    placeholder='Select Region'
                    onBlur={handleBlur('region_id')}
                    isDisabled={isReadOnly}
                  />
                  {touched.region_id && errors?.region_id && (
                    <span className='text-danger mt-2'>{errors?.region_id?.toString()}</span>
                  )}
                </div>
              </div>
              <div className='row mb-6'>
                <label className='col-lg-4 col-form-label fw-bold fs-6 required'>City</label>
                <div className='col-lg-8 fv-row'>
                  <DropdownAsyncSelect
                    key={JSON.stringify(selectedRegionName)}
                    loadOptions={loadCity}
                    value={selectedCityName}
                    onChange={onChangeSelected('city_id')}
                    placeholder='Select City'
                    onBlur={handleBlur('city_id')}
                    isDisabled={isReadOnly}
                  />
                  {touched.city_id && errors?.city_id && (
                    <span className='text-danger mt-2'>{errors?.city_id?.toString()}</span>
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
                    errorMessage={touched?.name ? errors?.name?.toString() : ''}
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
                  <InputTextAreaGroup
                    placeholder='Address'
                    isValid={!Boolean(errors?.address)}
                    errorMessage={touched?.address ? errors?.address?.toString() : ''}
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
                    errorMessage={touched?.phone_number ? errors?.phone_number?.toString() : ''}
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
                    errorMessage={touched?.email ? errors?.email?.toString() : ''}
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
                    errorMessage={touched?.url_website ? errors?.url_website?.toString() : ''}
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
                    errorMessage={touched?.url_instagram ? errors?.url_instagram?.toString() : ''}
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
                    errorMessage={touched?.url_tiktok ? errors?.url_tiktok?.toString() : ''}
                    value={values.url_tiktok}
                    onChange={handleChange('url_tiktok')}
                    onBlur={handleBlur('url_tiktok')}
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

export { GeneralInformationFormPage }

