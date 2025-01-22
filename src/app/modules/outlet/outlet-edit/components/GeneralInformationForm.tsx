import { NETWORK_ERROR, RESP } from '@/_metronic/helpers/network/network-consts'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { mediaUpload } from '@/app/core/media/_requests'
import { isAxiosError } from 'axios'
import { useFormik } from 'formik'
import html2canvas from 'html2canvas'
import QRCode from 'qrcode.react'
import { useEffect, useRef, useState } from 'react'
import ReactQuill from 'react-quill'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { KTCard, KTSVG, isNotEmpty, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import { useQueryRequest } from '../../core/QueryRequestProvider'
import {
    CreateConfigurationRequest,
    UpdateConfigurationRequest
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
import { useOutletForm } from '../core/OutletFormProvider'
import { DropdownBrand } from './DropdownBrand'
import { DropdownCity } from './DropdownCity'
import { DropdownProvince } from './DropdownProvince'
import { DropdownSubBrand } from './DropdownSubBrand'

const generalInformationScheme = Yup.object().shape({
  name: Yup.string().required('Nama Outlet tidak boleh kosong').default(''),
  outlet_code: Yup.string().required('Kode Outlet tidak boleh kosong').default(''),
  image_url: Yup.string().nullable().default(''),
  brand: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Brand tidak boleh kosong')
    .default(null),
  sub_brand: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Sub Brand tidak boleh kosong')
    .default(null),
  area: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Area tidak boleh kosong')
    .default(null),
  region: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Region tidak boleh kosong')
    .default(null),
  city: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('City tidak boleh kosong')
    .default(null),
  address: Yup.string().nullable().default(''),
  phone_number: Yup.string().nullable().default(''),
  email: Yup.string().nullable().default(''),
  url_website: Yup.string().nullable().default(''),
  url_instagram: Yup.string().nullable().default(''),
  url_tiktok: Yup.string().nullable().default(''),
  latitude: Yup.string().nullable().default(''),
  longitude: Yup.string().nullable().default(''),
  description: Yup.string().default(''),
})

type GeneralInformationInitialValue = {
  outlet_code: string
  image_url: string
  brand: any
  sub_brand: any
  area: any
  region: any
  city: any
  name: string
  address: string
  phone_number: string
  email: string
  url_website: string
  url_instagram: string
  url_tiktok: string
  isUpdated: boolean
  latitude: string
  longitude: string
  description: string
}

const generalInformationInitialValue: GeneralInformationInitialValue = {
  outlet_code: '',
  image_url: '',
  name: '',
  brand: null,
  sub_brand: null,
  area: null,
  region: null,
  city: null,
  address: '',
  phone_number: '',
  email: '',
  url_website: '',
  url_instagram: '',
  url_tiktok: '',
  isUpdated: false,
  latitude: '',
  longitude: '',
  description: '',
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
  const {updateStateBrand, updateStateProvince} = useQueryRequest()

  const contentRef = useRef(null)

  const [uploadLoading, setUploadLoading] = useState<boolean>(false)
  const [selectedFile, setSelectedFile] = useState<any>()
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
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

  const qrValue = process.env.REACT_APP_BASE_API_URL + '/order/' + data?.guid

  function downloadComponentAsImage() {
    html2canvas(contentRef!.current!).then((canvas) => {
      const link = document.createElement('a')
      link.download = data?.guid + '.png' // Customize filename if needed
      link.href = canvas.toDataURL('image/png')
      link.click()
    })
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
    validateOnChange: true,
    validate(values) {
      values.phone_number = values.phone_number?.toString()
    },
    onSubmit: async (values) => {
      if (
        values.name &&
        values.brand.value &&
        values.sub_brand.value &&
        values.area.value &&
        values.region.value &&
        values.city.value
      ) {
        if (!id) {
          const body = {
            outlet_code: values.outlet_code,
            name: values.name,
            sub_brand_id: values?.sub_brand?.value,
            brand_id: values?.brand?.value,
            area: values?.area?.value,
            region_id: values?.region?.value,
            city_id: values?.city?.value,
            image_url: values.image_url,
            address: values.address,
            phone_number: values.phone_number.toString() || '',
            email: values.email,
            url_website: values.url_website,
            url_instagram: values.url_instagram,
            url_tiktok: values.url_tiktok,
            latitude: values.latitude,
            longitude: values.longitude,
            description: values.description,
          }

          createOutlet(body)
            .then((data) => {
              // navigate('/master-data/outlet/list')
              if (data?.response?.message_en?.toLowerCase() === RESP.MSG_SUCCESS) {
                if (data.response?.data) {
                  if (organizationFormValid) {
                    const bodyOrganization = {
                      bank_account: organizationFormValue?.bank_account?.toString(),
                      organization_name: organizationFormValue?.organization_name?.label,
                      bank_name: organizationFormValue?.bank_name?.value,
                    }

                    if (organizationFormValue.organization_name.value) {
                      updateOutletOrganization(
                        organizationFormValue.guid_outlet_organization,
                        bodyOrganization
                      )
                        .then((data) => {
                          if (data?.response?.data.guid) {
                            const req = {
                              outlet_guid: data.response.data?.guid,
                              outlet_organization_guid:
                                organizationFormValue.organization_name.value,
                            }
                            //Update Join Organization is Exist
                            createJoinOutletAndOrganization(req)
                              .then((data) => {
                                console.log(data?.response?.data?.guid)
                                // navigate('/master-data/outlet/outlets/list')
                              })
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
                              .then((data) => {
                                console.log(data?.response?.data?.guid)
                                // navigate('/master-data/outlet/outlets/list')
                              })
                              .catch((err) => console.error(err))
                          }
                        })
                        .catch((err) => console.error(err))
                    }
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
            phone_number: generalInformationFormValue.phone_number,
            email: generalInformationFormValue.email,
            url_website: generalInformationFormValue.url_website,
            url_instagram: generalInformationFormValue.url_instagram,
            url_tiktok: generalInformationFormValue.url_tiktok,
            latitude: generalInformationFormValue.latitude,
            longitude: generalInformationFormValue.longitude,
            description: generalInformationFormValue.description,
          }
          updateOutlet(id, body)
            .then((data) => {
              if (data?.response?.message_en?.toLowerCase() === RESP.MSG_SUCCESS) {
                if (organizationFormValid) {
                  const bodyOrganization = {
                    bank_account: organizationFormValue?.bank_account?.toString() || '',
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
                      (
                        Number.parseFloat(configurationFormValue?.service_amount ?? 0) / 100
                      )?.toFixed(2) ?? '0'
                    createRequestBody.tax_amount =
                      (Number.parseFloat(configurationFormValue?.tax_amount ?? 0) / 100)?.toFixed(
                        2
                      ) ?? '0'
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

                    console.log("configurationFormValue General", configurationFormValue)
                    console.log("createRequestBody General", createRequestBody)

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
                      (
                        Number.parseFloat(configurationFormValue?.service_amount ?? 0) / 100
                      )?.toFixed(2) ?? '0'
                    updateRequestBody.tax_amount =
                      (Number.parseFloat(configurationFormValue?.tax_amount ?? 0) / 100)?.toFixed(
                        2
                      ) ?? '0'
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

              toast.error(data?.response?.message_id || NETWORK_ERROR)
            })
            .catch((err) => {
              if (isAxiosError(err)) {
                toast.error(err?.response?.data?.response?.message_id || NETWORK_ERROR)
                return
              }

              toast.error(NETWORK_ERROR)
            })
        }
      }
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    console.log(value)
    if (name === 'brand') {
      setFieldValue('brand', value || '')
    } else if (name === 'sub_brand') {
      setFieldValue('sub_brand', value || '')
    } else if (name === 'area') {
      setFieldValue('area', value || '')
    } else if (name === 'region') {
      setCityRequest({
        ...cityRequest,
        set_provinsi_id: value.value !== 'undefined',
        provinsi_id: value.value,
      })
      setFieldValue('city', '')
      setFieldValue('region', value || '')
    } else if (name === 'city') {
      setFieldValue('city', value || '')
    }
  }

  useEffect(() => {
    updateGeneralInformationFormValid(isValid)
    updateGeneralInformationFormValue(values)
  }, [values, isValid])

  useEffect(() => {
    if (id && data) {
      if (generalInformationFormValue && !generalInformationFormValue.isUpdated) {
        if (data?.region?.region_id) {
          updateStateProvince({
            value: data?.region?.region_id,
            ...updateStateProvince,
          })
        }
        if (data.brand_id) {
          updateStateBrand({
            value: data?.brand_id,
            ...updateStateBrand,
          })
        }
        setValues({
          outlet_code: data?.outlet_code,
          name: data?.name,
          brand: {value: data?.brand_id, label: data?.brand_name},
          sub_brand: {value: data?.sub_brand_id, label: data?.sub_brand_name},
          area: {value: data?.region?.area, label: data?.region?.area},
          region: {value: data?.region?.region_id, label: data?.region?.region_name},
          city: {value: data?.region?.city_id, label: data?.region?.city_name},
          image_url: data?.image_url,
          address: data?.region?.address,
          phone_number: data?.phone_number,
          email: data?.email,
          url_website: data?.url_website,
          url_instagram: data?.url_instagram,
          url_tiktok: data?.url_tiktok,
          isUpdated: true,
          latitude: data?.latitude || '',
          longitude: data?.longitude || '',
          description: data?.description || '',
        })
      } else {
        if (generalInformationFormValue.region.value) {
          updateStateProvince({
            value: data?.region?.region_id,
            ...updateStateProvince,
          })
        }
        if (generalInformationFormValue.brand.value) {
          updateStateBrand({
            value: generalInformationFormValue.brand.value,
            ...updateStateBrand,
          })
        }
        setValues({
          outlet_code: generalInformationFormValue?.outlet_code,
          name: generalInformationFormValue?.name,
          brand: generalInformationFormValue.brand,
          sub_brand: generalInformationFormValue.sub_brand,
          area: generalInformationFormValue.area,
          region: generalInformationFormValue.region,
          city: generalInformationFormValue.city,
          image_url: generalInformationFormValue?.image_url,
          address: generalInformationFormValue?.region?.address,
          phone_number: generalInformationFormValue?.phone_number,
          email: generalInformationFormValue?.email,
          url_website: generalInformationFormValue?.url_website,
          url_instagram: generalInformationFormValue?.url_instagram,
          url_tiktok: generalInformationFormValue?.url_tiktok,
          latitude: generalInformationFormValue?.latitude || '',
          longitude: generalInformationFormValue?.longitude || '',
          isUpdated: true,
          description: generalInformationFormValue?.description,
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

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    handleUploadFile(file)
  }

  const handleUploadFile = async (file: any) => {
    if (file) {
      try {
        setUploadLoading(true)
        const res = await mediaUpload(file)

        if (res?.message?.toLowerCase() === RESP.MSG_SUCCESS) {
          setSelectedFile({...selectedFile, preview: res?.data?.url})
          setFieldValue('image_url', res?.data?.url)
          // setFileUrl(res?.data?.url)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setUploadLoading(false)
      }
    } else {
      setSelectedFile(null)
    }
  }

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
            <h3 className='fw-bolder m-0'>General Information</h3>
          </div>
        </div>
        <div id='kt_detail_information' className='collapse show'>
          <form className='form' onSubmit={handleSubmit}>
            <div className='card-body border-top p-9'>
              <div className='row col-lg-12 mb-6'>
                <div className='row col-lg-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                    <span className=''>Profile Picture</span>
                  </label>
                  <div className='col-lg-8'>
                    <style
                      dangerouslySetInnerHTML={{
                        __html:
                          ".image-input-placeholder { background-image: url('assets/media/svg/files/blank-image.svg'); } [data-bs-theme=\"dark\"] .image-input-placeholder { background-image: url('assets/media/svg/files/blank-image-dark.svg'); }",
                      }}
                    />
                    <div
                      className='image-input image-input-empty image-input-outline image-input-placeholder input-image-wrapper w-125px h-125px position-relative'
                      data-kt-image-input='true'
                      style={{
                        backgroundImage: `url(${values.image_url})`,
                      }}
                    >
                      {/*begin::Preview existing avatar*/}
                      {uploadLoading && (
                        <div className='position-absolute w-100 h-100 d-flex flex-row justify-content-center align-items-center'>
                          <div className='spinner-border'>
                            <span className='sr-only'>Loading...</span>
                          </div>
                        </div>
                      )}
                      {!values.image_url && (
                        <img
                          src={toAbsoluteUrl(`/media/svg/files/blank-image.svg`)}
                          alt={'No Photo'}
                          className='image-input-wrapper w-125px h-125px'
                        />
                      )}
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
                          <input
                            type='file'
                            name='avatar'
                            accept='.jpg, .png, .jpeg'
                            onChange={handleFileChange}
                          />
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
                <div className='row col-lg-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>
                    <span className=''>QR Outlet</span>
                  </label>
                  <div className='col-auto pt-2 pb2' ref={contentRef}>
                    {data?.guid && <QRCode value={qrValue} size={150} />}
                  </div>
                  {data?.guid && (
                    <div className='col-auto d-flex align-items-center ms-5'>
                      <button
                        className='btn btn-icon btn-active-color-primary btn-sm'
                        type='button'
                        onClick={downloadComponentAsImage}
                      >
                        <KTSVG
                          path='/media/icons/duotune/files/fil027.svg'
                          className='svg-icon-muted svg-icon-3hx me-3'
                        />
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className='row'>
                <div className='col-6 mb-10'>
                  <InputGroup
                    label='Outlet Name'
                    placeholder='Outlet Name'
                    isValid={Boolean(values.name)}
                    errorMessage={
                      !Boolean(values.name) && touched?.name ? errors?.name?.toString() : ''
                    }
                    value={values.name}
                    onChange={handleChange('name')}
                    onBlur={handleBlur('name')}
                    disabled={isReadOnly}
                  />
                </div>
                <div className='col-6 mb-10'>
                  <InputGroup
                    label='Outlet Code'
                    placeholder='Outlet Code'
                    isValid={Boolean(values.outlet_code)}
                    errorMessage={
                      !Boolean(values.outlet_code) && touched?.outlet_code
                        ? errors?.outlet_code?.toString()
                        : ''
                    }
                    value={values.outlet_code}
                    onChange={handleChange('outlet_code')}
                    onBlur={handleBlur('outlet_code')}
                    disabled={isReadOnly}
                  />
                </div>
              </div>
              <div className='row mb-10'>
                <div className='col-6'>
                  <label className='required form-label'>Brand</label>
                  <DropdownBrand
                    currentValue={values.brand || null}
                    onBlur={handleBlur('brand')}
                    isDisabled={isReadOnly}
                    onValueChange={(newValue) => {
                      if (newValue) {
                        setFieldValue('brand', newValue)
                        setFieldValue('sub_brand', null)
                        updateStateBrand({
                          value: newValue.value,
                          ...updateStateBrand,
                        })
                      } else {
                        setFieldValue('brand', null)
                        setFieldValue('sub_brand', null)
                        updateStateBrand({
                          value: '',
                          ...updateStateBrand,
                        })
                      }
                    }}
                  />
                  {!Boolean(values.brand) && touched?.brand && (
                    <span className='text-danger mt-2'>{errors?.brand?.toString()}</span>
                  )}
                </div>
                <div className='col-6'>
                  <label className='required form-label'>Sub Brand</label>
                  <DropdownSubBrand
                    key={JSON.stringify(values.brand)}
                    currentValue={values.sub_brand || null}
                    onBlur={handleBlur('sub_brand')}
                    isDisabled={isReadOnly}
                    onValueChange={(newValue) => {
                      if (newValue) {
                        setFieldValue('sub_brand', newValue)
                      } else {
                        setFieldValue('sub_brand', null)
                      }
                    }}
                  />
                  {!Boolean(values.sub_brand) && touched?.sub_brand && (
                    <span className='text-danger mt-2'>{errors?.sub_brand?.toString()}</span>
                  )}
                </div>
              </div>
              <div className='row mb-10'>
                <div className='col-4'>
                  <label className='required form-label'>Area</label>
                  <DropdownSelect
                    options={optionsArea}
                    value={values.area}
                    onChange={onChangeSelected('area')}
                    placeholder='Select Area'
                    onBlur={handleBlur('area')}
                    isValid={Boolean(values.area)}
                    isDisabled={isReadOnly}
                  />
                  {!Boolean(values.area) && touched?.area && (
                    <span className='text-danger mt-2'>{errors?.area?.toString()}</span>
                  )}
                </div>
                <div className='col-4'>
                  <label className='required form-label'>Region</label>
                  <DropdownProvince
                    currentValue={values.region || null}
                    onBlur={handleBlur('region')}
                    isDisabled={isReadOnly}
                    onValueChange={(newValue) => {
                      if (newValue) {
                        setFieldValue('region', newValue)
                        setFieldValue('city', null)
                        updateStateProvince({
                          value: newValue.value,
                          ...updateStateProvince,
                        })
                      } else {
                        setFieldValue('region', null)
                        setFieldValue('city', null)
                        updateStateProvince({
                          value: '',
                          ...updateStateProvince,
                        })
                      }
                    }}
                  />
                  {!Boolean(values.region) && touched?.region && (
                    <span className='text-danger mt-2'>{errors?.region?.toString()}</span>
                  )}
                </div>
                <div className='col-4'>
                  <label className='required form-label'>City</label>
                  <DropdownCity
                    key={JSON.stringify(values.region)}
                    currentValue={values.city || null}
                    onBlur={handleBlur('city')}
                    isDisabled={isReadOnly}
                    onValueChange={(newValue) => {
                      if (newValue) {
                        setFieldValue('city', newValue)
                      } else {
                        setFieldValue('city', null)
                      }
                    }}
                  />
                  {!Boolean(values.city) && touched?.city && (
                    <span className='text-danger mt-2'>{errors?.city?.toString()}</span>
                  )}
                </div>
              </div>
              <div className='col-12 mb-10'>
                <InputTextAreaGroup
                  label='Address'
                  required={false}
                  placeholder='Address'
                  value={values.address}
                  onChange={handleChange('address')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Phone Number'
                  placeholder='Phone Number'
                  value={values.phone_number}
                  onChange={handleChange('phone_number')}
                  disabled={isReadOnly}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  label='Email'
                  placeholder='Email'
                  value={values.email}
                  onChange={handleChange('email')}
                  disabled={isReadOnly}
                  required={false}
                />
              </div>
              <div className='col-12 mb-10'>
                <label className='form-label'>Description</label>
                <ReactQuill
                  theme='snow'
                  value={values.description}
                  onChange={handleChange('description')}
                  readOnly={isReadOnly}
                />
              </div>
              <div className='row'>
                <div className='col-4'>
                  <InputGroup
                    label='Url Website'
                    placeholder='Url Website'
                    value={values.url_website}
                    onChange={handleChange('url_website')}
                    disabled={isReadOnly}
                    required={false}
                  />
                </div>
                <div className='col-4'>
                  <InputGroup
                    label='Url Instagram'
                    placeholder='Url Instagram'
                    value={values.url_instagram}
                    onChange={handleChange('url_instagram')}
                    disabled={isReadOnly}
                    required={false}
                  />
                </div>
                <div className='col-4'>
                  <InputGroup
                    label='Url Tiktok'
                    placeholder='Url Tiktok'
                    value={values.url_tiktok}
                    onChange={handleChange('url_tiktok')}
                    disabled={isReadOnly}
                    required={false}
                  />
                </div>
              </div>
              <div className='row mt-4'>
                <div className='col-6'>
                  <InputGroup
                    label='Latitude'
                    placeholder='Latitude'
                    value={values.latitude}
                    onChange={handleChange('latitude')}
                    disabled={isReadOnly}
                    required={false}
                  />
                </div>
                <div className='col-6'>
                  <InputGroup
                    label='Longitude'
                    placeholder='Longitude'
                    value={values.longitude}
                    onChange={handleChange('longitude')}
                    disabled={isReadOnly}
                    required={false}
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

