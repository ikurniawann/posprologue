import {FC, useLayoutEffect} from 'react'
import {Link} from 'react-router-dom'
import { KTCard, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'

const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Customer',
    path: '/sales-marketing/customer/customer-list',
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

const AddCustomerPage: FC = () => {
  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <div
            className='card-header border-0 cursor-pointer'
            role='button'
            data-bs-toggle='collapse'
            data-bs-target='#kt_general_information'
            aria-expanded='true'
            aria-controls='kt_general_information'
          >
            <div className='card-title m-0'>
              <h3 className='fw-bolder m-0'>General Information</h3>
            </div>
          </div>
          <div id='kt_general_information' className='collapse show'>
            <form noValidate className='form'>
              <div className='card-body border-top p-9'>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>Profile Picture</label>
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
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>Outlet</label>
                  <div className='col-lg-8 fv-row'>
                    <select
                      className='form-select form-select-solid form-select-lg fw-normal'
                      name='outlet'
                    >
                      <option value=''>Select Outlet...</option>
                      <option value='outlet-1'>Outlet 1</option>
                      <option value='outlet-2'>Outlet 2</option>
                      <option value='outlet-3'>Outlet 3</option>
                    </select>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                    Full Name
                  </label>
                  <div className='col-lg-8'>
                    <div className='row'>
                      <div className='col-lg-12 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid mb-3 mb-lg-0'
                          placeholder='Fullname'
                          name='fName'
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>
                    <span className=''>Phone Number</span>
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <input
                      type='text'
                      className='form-control form-control-lg form-control-solid'
                      placeholder='Phone Number'
                      name='phone-number'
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
                    />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6 required'>Gender</label>
                  <div className='col-lg-8 fv-row'>
                    <select
                      className='form-select form-select-solid form-select-lg fw-normal'
                      name='gender'
                    >
                      <option value=''>Select Gender...</option>
                      <option value='pria'>Laki-laki</option>
                      <option value='wanita'>Perempuan</option>
                    </select>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>
                    Date of Birth
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <input
                      type='date'
                      className='form-control form-control-lg form-control-solid'
                      placeholder='Date of Birth'
                      name='dob'
                    />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>
                    Province
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <select
                      className='form-select form-select-solid form-select-lg fw-normal'
                      name='province'
                    >
                      <option value=''>Select Province...</option>
                      <option value='province-1'>Province 1</option>
                      <option value='province-2'>Province 2</option>
                      <option value='province-3'>Province 3</option>
                      <option value='province-4'>Province 4</option>
                      <option value='province-5'>Province 5</option>
                    </select>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>
                    City
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <select
                      className='form-select form-select-solid form-select-lg fw-normal'
                      name='city'
                    >
                      <option value=''>Select City...</option>
                      <option value='city-1'>City 1</option>
                      <option value='city-2'>City 2</option>
                      <option value='city-3'>City 3</option>
                      <option value='city-4'>City 4</option>
                      <option value='city-5'>City 5</option>
                    </select>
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
              <div className='card-footer d-flex justify-content-end py-6 px-9'>
                <Link to='/sales-marketing/customer/customer-list' className='link-primary'>
                  <button type='submit' className='btn btn-primary'>
                    Save
                  </button>
                </Link>
              </div>
            </form>
          </div>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const AddCustomerWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={outletBreadcrumbs}>Add Customer</PageTitle>
      <AddCustomerPage />
    </>
  )
}

export default AddCustomerWrapper
