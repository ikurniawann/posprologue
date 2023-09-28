import {FC, useEffect, useLayoutEffect} from 'react'
import {KTCard, KTSVG, toAbsoluteUrl} from '../../../../../../_metronic/helpers'
import {PageLink, PageTitle, useLayout} from '../../../../../../_metronic/layout/core'
import {ModalProvider} from '../../../../order/core/_ModalProvider'
import {Link, useParams} from 'react-router-dom'
import moment from 'moment'

const employeeBreadcrumbs: Array<PageLink> = [
  {
    title: 'Pegawai',
    path: '/human-resource/employee',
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

const EditEmployeePage: FC = () => {
  const {config, updateConfig} = useLayout()
  const {isView} = useParams() // Access the user ID from the URL
  const date = new Date()

  useEffect(() => {
    console.log(isView)
    console.log(date)
  }, [])

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: false,
          filterButton: false,
          primaryButton: false,
        },
        sidebar: {
          ...config.app?.sidebar,
          default: {
            ...config.app?.sidebar?.default,
            minimize: {
              ...config.app?.sidebar?.default?.minimize,
              desktop: {
                ...config.app?.sidebar?.default?.minimize?.desktop,
                default: true,
              },
            },
          },
        },
      },
    })
  }, [])

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 pt-9 ps-9 pe-9'>
          <div className='d-flex flex-wrap flex-sm-nowrap'>
            <div className='me-7 mb-4'>
              <div className='symbol symbol-100px symbol-lg-160px symbol-fixed position-relative'>
                <img src={toAbsoluteUrl(`/media/avatars/300-1.jpg`)} alt='Metronic' />
              </div>
            </div>
            <div className='flex-grow-1'>
              <div className='d-flex justify-content-between align-items-start flex-wrap mb-2'>
                <div className='d-flex flex-column'>
                  <div className='d-flex align-items-center mb-2'>
                    <a href='#' className='text-gray-800 text-hover-primary fs-2 fw-bolder me-1'>
                      Max Smith
                    </a>
                    <a
                      href='#'
                      className='btn btn-sm btn-light-success fw-bolder ms-2 fs-8 py-1 px-3'
                    >
                      Therapist
                    </a>
                  </div>
                  <div className='d-flex flex-wrap fw-bold fs-6 mb-4 pe-2'>
                    <a
                      href='#'
                      className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'
                    >
                      <i className='ki-duotone ki-geolocation fs-4 me-1'>
                        <span className='path1' />
                        <span className='path2' />
                        <span className='path3' />
                      </i>
                      Brand
                    </a>
                    <a
                      href='#'
                      className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'
                    >
                      <i className='ki-duotone ki-geolocation fs-4 me-1'>
                        <span className='path1' />
                        <span className='path2' />
                      </i>
                      Sub Brand
                    </a>
                    <a
                      href='#'
                      className='d-flex align-items-center text-gray-400 text-hover-primary mb-2'
                    >
                      <i className='ki-duotone ki-geolocation fs-4 me-1'>
                        <span className='path1' />
                        <span className='path2' />
                      </i>
                      Hotel Vio Bandung
                    </a>
                  </div>
                </div>
                <div className='d-flex my-0'>
                  <a href='/human-resource/employee' className='btn btn-active-icon-primary btn-active-text-primary'>
                    <span className='svg-icon svg-icon-1'>
                    <KTSVG
                        path='/media/icons/duotune/arrows/arr002.svg'
                        className='svg-icon-muted svg-icon-1hx me-3'
                      />
                    </span>
                    Back
                  </a>
                </div>
              </div>
              <div className='d-flex flex-wrap flex-stack'>
                <div className='d-flex flex-column flex-grow-1 pe-8'>
                  <div className='d-flex flex-wrap'>
                    <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                      <div className='d-flex align-items-center'>
                        <i className='ki-duotone ki-arrow-up fs-3 text-success me-2'>
                          <span className='path1' />
                          <span className='path2' />
                        </i>
                        <div className='fs-2 fw-bolder'>Rp. 2.700.000</div>
                      </div>
                      <div className='fw-bold fs-6 text-gray-400'>Total Sales</div>
                    </div>
                    <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                      <div className='d-flex align-items-center'>
                        <i className='ki-duotone ki-arrow-up fs-3 text-success me-2'>
                          <span className='path1' />
                          <span className='path2' />
                        </i>
                        <div className='fs-2 fw-bolder'>78</div>
                      </div>
                      <div className='fw-bold fs-6 text-gray-400'>Total Product</div>
                    </div>
                  </div>
                </div>
                <div className='d-flex align-items-center w-200px w-sm-300px flex-column mt-3'>
                  <div className='d-flex justify-content-between w-100 mt-auto mb-2'>
                    <span className='fw-bold fs-6 text-gray-400'>Profile Compleation</span>
                    <span className='fw-bolder fs-6'>100%</span>
                  </div>
                  <div className='h-5px mx-3 w-100 bg-light mb-3'>
                    <div
                      className='bg-success rounded h-5px'
                      role='progressbar'
                      style={{width: '100%'}}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </KTCard>
        <KTCard className='py-4 mt-9'>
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
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>Brand/Sub Brand</label>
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
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>Outlet</label>
                  <div className='col-lg-8 fv-row'>
                    <select
                      className='form-select form-select-solid form-select-lg fw-bold'
                      name='outlet'
                      disabled={isView === 'true' ? true : false}
                    >
                      <option value='outlet-1'>Outlet 1</option>
                      <option value='outlet-2'>Outlet 2</option>
                      <option value='outlet-3'>Outlet 3</option>
                    </select>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                    Full Name/Nickname
                  </label>
                  <div className='col-lg-8'>
                    <div className='row'>
                      <div className='col-lg-6 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid mb-3 mb-lg-0'
                          placeholder='Fullname'
                          defaultValue={'Max Smith'}
                          name='fName'
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                      <div className='col-lg-6 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Nickname'
                          name='lName'
                          defaultValue={'John'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6 required'>Job Title</label>
                  <div className='col-lg-8 fv-row'>
                    <select
                      className='form-select form-select-solid form-select-lg fw-bold'
                      name='job-title'
                      disabled={isView === 'true' ? true : false}
                    >
                      <option value='outlet-1'>Job Title 1</option>
                      <option value='outlet-2'>Job Title 2</option>
                      <option value='outlet-3'>Job Title 3</option>
                    </select>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6 required'>
                    Date of Birth
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <input
                      type='date'
                      className='form-control form-control-lg form-control-solid'
                      placeholder='Date of Birth'
                      name='dob'
                      readOnly={isView === 'true' ? true : false}
                    />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6 required'>Gender</label>
                  <div className='col-lg-8 fv-row'>
                    <select
                      className='form-select form-select-solid form-select-lg fw-bold'
                      name='gender'
                      disabled={isView === 'true' ? true : false}
                    >
                      <option value='pria'>Pria</option>
                      <option value='wanita'>Wanita</option>
                    </select>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>
                    <span className='required'>Phone Number</span>
                  </label>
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
                  <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                    Marital Status
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <select
                      className='form-select form-select-solid form-select-lg fw-bold'
                      name='marital-status'
                      disabled={isView === 'true' ? true : false}
                    >
                      <option value='marital-status-1'>Marital Status 1</option>
                      <option value='marital-status-2'>Marital Status 2</option>
                      <option value='marital-status-3'>Marital Status 3</option>
                      <option value='marital-status-4'>Marital Status 4</option>
                      <option value='marital-status-5'>Marital Status 5</option>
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
                      defaultValue={'max.smith@gmail.com'}
                      readOnly={isView === 'true' ? true : false}
                    />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>
                    <span>Address (ID Card)</span>
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <input
                      type='text'
                      className='form-control form-control-lg form-control-solid'
                      placeholder='Address (ID Card)'
                      name='address-id-card'
                      defaultValue={'Jl Sukakarya II no. 40'}
                      readOnly={isView === 'true' ? true : false}
                    />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>
                    <span>Address (Domicile)</span>
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <input
                      type='text'
                      className='form-control form-control-lg form-control-solid'
                      placeholder='Address (Domicile)'
                      name='address-domicile'
                      defaultValue={'Bandung'}
                      readOnly={isView === 'true' ? true : false}
                    />
                  </div>
                </div>
                <div className='row'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6 required'>
                    Join Date
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <input
                      type='date'
                      className='form-control form-control-lg form-control-solid'
                      placeholder='Join Date'
                      name='join-date'
                      readOnly={isView === 'true' ? true : false}
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>
        </KTCard>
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
              <h3 className='fw-bolder m-0'>Detail Information</h3>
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
                <Link to='/employee' className='link-primary'>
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

const EditEmployeeWrapper: FC = () => {
  const {isView} = useParams() // Access the user ID from the URL
  return (
    <>
      <PageTitle breadcrumbs={employeeBreadcrumbs}>
        {isView === 'false' ? 'Edit Pegawai' : 'Pegawai'}
      </PageTitle>
      <EditEmployeePage />
    </>
  )
}

export default EditEmployeeWrapper
