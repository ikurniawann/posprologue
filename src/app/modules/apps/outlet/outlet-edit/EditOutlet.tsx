import {FC, useEffect} from 'react'
import {Link, useParams} from 'react-router-dom'
import {KTCard, toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {PageLink, PageTitle} from '../../../../../_metronic/layout/core'
import {ModalProvider} from '../../../order/core/_ModalProvider'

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

const EditOutletPage: FC = () => {
  const {isView} = useParams() // Access the user ID from the URL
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
                  Organizationssss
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
                            <select
                              className='form-select form-select-solid form-select-lg fw-bold'
                              name='brand'
                              disabled={isView === 'true' ? true : false}
                            >
                              <option value='brand-1'>Brand 1</option>
                              <option value='brand-2'>Brand 2</option>
                              <option value='brand-3'>Brand 3</option>
                            </select>
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <select
                              className='form-select form-select-solid form-select-lg fw-bold'
                              name='sub-brand'
                              disabled={isView === 'true' ? true : false}
                            >
                              <option value='sub-brand-1'>Sub Brand 1</option>
                              <option value='sub-brand-2'>Sub Brand 2</option>
                              <option value='sub-brand-3'>Sub Brand 3</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>Area</label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='area'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='wib'>WIB</option>
                          <option value='wita'>WITA</option>
                          <option value='wit'>WIT</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        Region
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='region'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='region-1'>Region 1</option>
                          <option value='region-2'>Region 2</option>
                          <option value='region-2'>Region 3</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>City</label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='city'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='city-1'>Bandung</option>
                          <option value='city-2'>Jakarta</option>
                          <option value='city-2'>Bogor</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        <span>Outlet Name</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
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
                          className='form-control form-control-lg form-control-solid'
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
                          className='form-control form-control-lg form-control-solid'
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
                          className='form-control form-control-lg form-control-solid'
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
                          className='form-control form-control-lg form-control-solid'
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
                          className='form-control form-control-lg form-control-solid'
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
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Url Tiktok'
                          name='url-tiktok'
                          defaultValue={'tiktok.com/vio.bandung'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                  <div className='card-footer d-flex justify-content-end py-6 px-9'>
                    <Link to='#' className='link-primary'>
                      <button type='submit' className='btn btn-primary'>
                        Save
                      </button>
                    </Link>
                  </div>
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
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='organization-name'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='organization-1'>Organization 1</option>
                          <option value='organization-2'>Organization 2</option>
                          <option value='organization-3'>Organization 3</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Bank</label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='marital-status'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='bri'>Bank Rakyat Indonesia (BRI)</option>
                          <option value='marital-status-2'>Bank Mandiri</option>
                          <option value='marital-status-3'>Bank Negara Indonesia (BNI)</option>
                          <option value='marital-status-4'>Bank Central Asia (BCA)</option>
                          <option value='marital-status-5'>Bank Danamon</option>
                          <option value='marital-status-5'>Bank CIMB Niaga</option>
                          <option value='marital-status-5'>Bank Panin</option>
                          <option value='marital-status-5'>Bank Permata</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Bank Account</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Bank Account'
                          name='bank-account'
                          defaultValue={'1234567'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                  <div className='card-footer d-flex justify-content-end py-6 px-9'>
                    <Link to='#' className='link-primary'>
                      <button type='submit' className='btn btn-primary'>
                        Save
                      </button>
                    </Link>
                  </div>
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
                          className='form-control form-control-lg form-control-solid'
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
                          className='form-control form-control-lg form-control-solid'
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
                          className='form-control form-control-lg form-control-solid'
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
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='pushmail-type'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='daily-sales'>Daily Sales</option>
                          <option value='inventory-alert'>Inventory Alert</option>
                          <option value='account-receivable-notification'>
                            Account Receivable Notification
                          </option>
                          <option value='employee-contract-notification'>
                            Employee Contract Notification
                          </option>
                          <option value='outlet-partnership-contract'>
                            Outlet Partnership Contract
                          </option>
                          \
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Email</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Email'
                          name='email'
                          defaultValue={'vio.bandung@gmail.com'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                  <div className='card-footer d-flex justify-content-end py-6 px-9'>
                    <Link to='#' className='link-primary'>
                      <button type='submit' className='btn btn-primary'>
                        Save
                      </button>
                    </Link>
                  </div>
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
                  <h3 className='fw-bolder m-0'>Configuration</h3>
                </div>
              </div>
              <div id='kt_detail_information' className='collapse show'>
                <form noValidate className='form'>
                  <div className='card-body border-top p-9'>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span className=''>Nomor Induk Karyawan (NIK)</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Nomor Induk Karyawan (NIK)'
                          name='nik'
                          defaultValue={'1234567890'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span className=''>NPWP</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='NPWP'
                          name='npwp'
                          defaultValue={'1234567890'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Bank</label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='marital-status'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='bri'>Bank Rakyat Indonesia (BRI)</option>
                          <option value='marital-status-2'>Bank Mandiri</option>
                          <option value='marital-status-3'>Bank Negara Indonesia (BNI)</option>
                          <option value='marital-status-4'>Bank Central Asia (BCA)</option>
                          <option value='marital-status-5'>Bank Danamon</option>
                          <option value='marital-status-5'>Bank CIMB Niaga</option>
                          <option value='marital-status-5'>Bank Panin</option>
                          <option value='marital-status-5'>Bank Permata</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Bank Account</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Bank Account'
                          name='bank-account'
                          defaultValue={'1234567'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Insurance</label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='marital-status'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='insurance-1'>Insurance Company 1</option>
                          <option value='insurance-2'>Insurance Company 2</option>
                          <option value='insurance-3'>Insurance Company 3</option>
                          <option value='insurance-4'>Insurance Company 4</option>
                          <option value='insurance-5'>Insurance Company 5</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Insurance Number</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Insurance Number'
                          name='insurance-number'
                          defaultValue={'1234567'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>BPJS Ketenagakerjaan</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='BPJS Ketenagakerjaan'
                          name='bpjs-ketenagakerjaan'
                          defaultValue={'1234567890'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Social Media</label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='marital-status'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='instagram'>Instagram</option>
                          <option value='tik-tok'>Tik-tok</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'></label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg form-control-solid mb-3 mb-lg-0'
                              placeholder='Username'
                              name='fName'
                              defaultValue={'john'}
                              readOnly={isView === 'true' ? true : false}
                            />
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg form-control-solid'
                              placeholder='Url'
                              name='lName'
                              defaultValue={'instagram.com/john'}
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
                  <div className='card-footer d-flex justify-content-end py-6 px-9'>
                    <Link to='#' className='link-primary'>
                      <button type='submit' className='btn btn-primary'>
                        Save
                      </button>
                    </Link>
                  </div>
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
  const {isView} = useParams() // Access the user ID from the URL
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
