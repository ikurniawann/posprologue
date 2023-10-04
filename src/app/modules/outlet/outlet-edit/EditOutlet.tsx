import { FC, useEffect, useLayoutEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KTCard, toAbsoluteUrl } from '../../../../_metronic/helpers'
import { PageLink, PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import Select from 'react-select'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'

const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Outlet',
    path: '/outlet/outlet-list',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const optionsMailType = [
  { value: 'daily-sales', label: 'Daily Sales' },
  { value: 'inventory-alert', label: 'Inventory Alert' },
  { value: 'account-receivable-notification', label: 'Account Receivable Notification' },
  { value: 'employee-contract-notification', label: 'Employee Contract Notification' },
  { value: 'outlet-partnership-contract', label: 'Outlet Partnership Contract' },
]

const optionsOrganization = [
  { value: 'organization_1', label: 'Organization 1' },
  { value: 'organization_2', label: 'Organization 2' },
  { value: 'organization_3', label: 'Organization 3' },
]

const optionsArea = [
  { value: 'area_1', label: 'Area 1' },
  { value: 'area_2', label: 'Area 2' },
  { value: 'area_3', label: 'Area 3' },
]

const optionsBrand = [
  { value: 'brand_1', label: 'Brand 1' },
  { value: 'brand_2', label: 'Brand 2' },
  { value: 'brand_3', label: 'Brand 3' },
]

const optionsSubBrand = [
  { value: 'sub_brand_1', label: 'Sub Brand 1' },
  { value: 'sub_brand_2', label: 'Sub Brand 2' },
  { value: 'sub_brand_3', label: 'Sub Brand 3' },
]

const optionsRegion = [
  { value: 'region_1', label: 'Region 1' },
  { value: 'region_2', label: 'Region 2' },
  { value: 'region_3', label: 'Region 3' },
]

const optionsCity = [
  { value: 'city_1', label: 'City 1' },
  { value: 'city_2', label: 'City 2' },
  { value: 'city_3', label: 'City 3' },
]

const optionsPartnerOrganization = [
  { value: 'partner_organization_1', label: 'Partner Organization 1' },
  { value: 'partner_organization_2', label: 'Partner Organization 2' },
  { value: 'partner_organization_3', label: 'Partner Organization 3' },
]

const optionsBank = [
  { value: 'bri', label: 'Bank Rakyat Indonesia (BRI)' },
  { value: 'mandiri', label: 'Bank Mandiri' },
  { value: 'bca', label: 'Bank Central Asia (BCA)' },
  { value: 'danamon', label: 'Bank Danamon' },
  { value: 'cimb-niaga', label: 'Bank CIMB Niaga' },
]

const EditOutletPage: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const date = new Date()

  useEffect(() => {
    console.log(isView)
    console.log(date)
    console.log('huwiw')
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
                              'url("/metronic8/demo1/assets/media/svg/avatars/blank.svg")',
                          }}
                        >
                          {/*begin::Preview existing avatar*/}
                          <img
                            src={toAbsoluteUrl(`/media/svg/avatars/blank.svg`)}
                            alt={'No Photo'}
                            className='image-input-wrapper w-125px h-125px'
                          />
                          {/*end::Preview existing avatar*/}
                          {/*begin::Label*/}
                          {isView === 'false' ? (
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
                            <Select isDisabled={isView === 'true' ? true : false} defaultValue={{ value: 'brand_1', label: 'Brand 1' }} options={optionsBrand} placeholder='Select Brand' />
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <Select isDisabled={isView === 'true' ? true : false} defaultValue={{ value: 'sub_brand_1', label: 'Sub Brand 1' }} options={optionsSubBrand} placeholder='Select Sub Brand' />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>Area</label>
                      <div className='col-lg-8 fv-row'>
                        <Select isDisabled={isView === 'true' ? true : false} defaultValue={{ value: 'area_1', label: 'Area 1' }} options={optionsArea} placeholder='Select Area' />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        Region
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <Select isDisabled={isView === 'true' ? true : false} defaultValue={{ value: 'region_1', label: 'Region 1' }} options={optionsRegion} placeholder='Select Region' />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>City</label>
                      <div className='col-lg-8 fv-row'>
                        <Select isDisabled={isView === 'true' ? true : false} options={optionsCity} defaultValue={{ value: 'city_1', label: 'City 1' }} placeholder='Select City' />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        <span>Outlet Name</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Outlet Name'
                          name='outlet-name'
                          defaultValue={'Hotel Vio Bandung'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Address</label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Address'
                          name='outlet-name'
                          defaultValue={'Jalan Pasteur, Bandung'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Phone Number</label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Phone Number'
                          name='phone-number'
                          defaultValue={'081122334455'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Email</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Email'
                          name='email'
                          defaultValue={'vio.bandung@gmail.com'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Url Website</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Url Website'
                          name='url-website'
                          defaultValue={'vio.bandung.com'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Url Instagram</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Url Instagram'
                          name='url-instagram'
                          defaultValue={'instagram.com/vio.bandung'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Url Tiktok</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Url Tiktok'
                          name='url-tiktok'
                          defaultValue={'tiktok.com/vio.bandung'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                  ({isView === 'false' && <div className='card-footer d-flex justify-content-end py-6 px-9'>
                    <Link to='#' className='link-primary'>
                      <button type='submit' className='btn btn-primary'>
                        Save
                      </button>
                    </Link>
                  </div>})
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
                        <Select isDisabled={isView === 'true' ? true : false} defaultValue={{ value: 'organization_1', label: 'Organization 1' }}  options={optionsOrganization} placeholder='Select Organization Name' />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Bank</label>
                      <div className='col-lg-8 fv-row'>
                        <Select isDisabled={isView === 'true' ? true : false} defaultValue={{ value: 'bri', label: 'Bank Rakyat Indonesia (BRI)'}} options={optionsBank} placeholder='Select Bank' />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Bank Account</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Bank Account'
                          name='bank-account'
                          defaultValue={'1234567'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                  ({isView === 'false' && <div className='card-footer d-flex justify-content-end py-6 px-9'>
                    <Link to='#' className='link-primary'>
                      <button type='submit' className='btn btn-primary'>
                        Save
                      </button>
                    </Link>
                  </div>})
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
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Tax (%)'
                          name='tax'
                          defaultValue={'0.11'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span className=''>Services (%)</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Services (%)'
                          name='services'
                          defaultValue={'0.05'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span className=''>Tax Order Number</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Tax Order Number'
                          name='tax-order-number'
                          defaultValue={'1'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Pushmail Type</label>
                      <div className='col-lg-8 fv-row'>
                        <Select isDisabled={isView === 'true' ? true : false} defaultValue={{ value: 'daily-sales', label: 'Daily Sales' }} options={optionsMailType} placeholder='Select Pushmail Type' />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Email</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg'
                          placeholder='Email'
                          name='email'
                          defaultValue={'vio.bandung@gmail.com'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                  ({isView === 'false' && <div className='card-footer d-flex justify-content-end py-6 px-9'>
                    <Link to='#' className='link-primary'>
                      <button type='submit' className='btn btn-primary'>
                        Save
                      </button>
                    </Link>
                  </div>})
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
                        <Select isDisabled={isView === 'true' ? true : false} defaultValue={{ value: 'partner_organization_1', label: 'Partner Organization 1' }} options={optionsPartnerOrganization} placeholder='Select Partner Organization' />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>Start / End Date</label>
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
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>Outlet / Partner Profit Sharing (%)</label>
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
                              readOnly={isView === 'true' ? true : false}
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
                              readOnly={isView === 'true' ? true : false}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>Outlet / Partner Service Charge Sharing (%)</label>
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
                              readOnly={isView === 'true' ? true : false}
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
                              readOnly={isView === 'true' ? true : false}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>Signed By</label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Full Name'
                              name='fName'
                              defaultValue={'Jhon Doe'}
                              readOnly={isView === 'true' ? true : false}
                            />
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Position'
                              name='fName'
                              defaultValue={'Director of Operation'}
                              readOnly={isView === 'true' ? true : false}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        Remarks
                      </label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-12 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg mb-3 mb-lg-0'
                              placeholder='Remarks'
                              name='fName'
                              defaultValue={'Lorem Ipsum'}
                              readOnly={isView === 'true' ? true : false}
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
                          {isView === 'false' ? (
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
                    {/* <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>Communication</label>
                  <div className='col-lg-8 fv-row'>
                    <div className='d-flex align-items-center mt-3'>
                      <label className='form-check form-check-inline form-check-solid me-5'>
                        <input
                          className='form-check-input'
                          name='communication[]'
                          type='checkbox'
                        />
                        <span className='fw-bold ps-2 fs-6'>Email</span>
                      </label>
                      <label className='form-check form-check-inline form-check-solid'>
                        <input
                          className='form-check-input'
                          name='communication[]'
                          type='checkbox'
                        />
                        <span className='fw-bold ps-2 fs-6'>Phone</span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className='row mb-0'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>Allow Marketing</label>
                  <div className='col-lg-8 d-flex align-items-center'>
                    <div className='form-check form-check-solid form-switch fv-row'>
                      <input
                        className='form-check-input w-45px h-30px'
                        type='checkbox'
                        id='allowmarketing'
                      />
                      <label className='form-check-label' />
                    </div>
                  </div>
                </div> */}
                  </div>
                  ({isView === 'false' && <div className='card-footer d-flex justify-content-end py-6 px-9'>
                    <Link to='#' className='link-primary'>
                      <button type='submit' className='btn btn-primary'>
                        Save
                      </button>
                    </Link>
                  </div>})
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
  const { isView } = useParams() // Access the user ID from the URL
  return (
    <>
      <PageTitle breadcrumbs={outletBreadcrumbs}>
        {isView === 'false' ? 'Edit Outlet' : 'Outlet'}
      </PageTitle>
      <EditOutletPage />
    </>
  )
}

export default EditOutletWrapper
