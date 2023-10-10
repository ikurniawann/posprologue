import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {initialFilterCity} from '@/app/core/commons/city/_models'
import {getCity} from '@/app/core/commons/city/_requests'
import {initialFilterProvince} from '@/app/core/commons/province/_models'
import {getProvince} from '@/app/core/commons/province/_requests'
import {initialFilterMasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {Form, Formik, useFormik} from 'formik'
import moment from 'moment'
import {FC, useEffect, useState} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import Select from 'react-select'
import * as Yup from 'yup'
import {KTCard, QUERIES, isNotEmpty, toAbsoluteUrl} from '../../../../_metronic/helpers'
import {ModalProvider} from '../../order/core/_ModalProvider'
import {getOutletById} from '../core/_requests'
import {OrganizationFormPage} from './components/OrganizationForm'
import { GeneralInformationFormPage } from './components/GeneralInformationForm'

const optionsMailType = [
  {value: 'daily-sales', label: 'Daily Sales'},
  {value: 'inventory-alert', label: 'Inventory Alert'},
  {value: 'account-receivable-notification', label: 'Account Receivable Notification'},
  {value: 'employee-contract-notification', label: 'Employee Contract Notification'},
  {value: 'outlet-partnership-contract', label: 'Outlet Partnership Contract'},
]

const optionsPartnerOrganization = [
  {value: 'partner_organization_1', label: 'Partner Organization 1'},
  {value: 'partner_organization_2', label: 'Partner Organization 2'},
  {value: 'partner_organization_3', label: 'Partner Organization 3'},
]

const outletScheme = Yup.object().shape({
  tax_amount: Yup.number().nullable().default(0),
  service_amount: Yup.number().nullable().default(0),
  tax_order_number: Yup.number().nullable().default(0),
  email_configuration: Yup.string().nullable().default(''),
  custom_field: Yup.string().nullable().default(''),
})

const outletInitialValue = {
  tax_amount: 0,
  service_amount: 0,
  tax_order_number: 0,
  email_configuration: '',
  custom_field: '',
}

const EditOutletPage: FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)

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
    validationSchema: outletScheme,
    initialValues: outletInitialValue,
    onSubmit: (values) => {
      // if (!id) {
      //   createProductCategory(values)
      //     .then((data) => {
      //       navigate('/master-data/product/category/list')
      //     })
      //     .catch((err) => console.error(err))
      //   return
      // }
      // updateOrganization(id, values)
      //   .then((data) => {
      //     navigate('/master-data/outlet/list')
      //   })
      //   .catch((err) => console.error(err))
    },
  })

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
                <GeneralInformationFormPage />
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
                <OrganizationFormPage />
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
