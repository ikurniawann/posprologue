import { FC, useEffect, useLayoutEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KTCard, KTSVG, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import Select from 'react-select'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'

const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Contract Employee',
    path: '/human-resource/contract-employee',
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

const optionsOutlet = [
  { value: 'outlet_1', label: 'Outlet 1' },
  { value: 'outlet_2', label: 'Outlet 2' },
  { value: 'outlet_3', label: 'Outlet 3' },
]

const optionsContractType = [
  { value: 'outlet_1', label: 'Contract Type 1' },
  { value: 'outlet_2', label: 'Contract Type 2' },
  { value: 'outlet_3', label: 'Contract Type 3' },
]

const optionsDepartment = [
  { value: 'outlet_1', label: 'Department 1' },
  { value: 'outlet_2', label: 'Department 2' },
  { value: 'outlet_3', label: 'Department 3' },
]

const optionsJobTitle = [
  { value: 'outlet_1', label: 'Job Title 1' },
  { value: 'outlet_2', label: 'Job Title 2' },
  { value: 'outlet_3', label: 'Job Title 3' },
]

const EditContractEmployeePage: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const date = new Date()

  useEffect(() => {
    console.log(isView)
    console.log(date)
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
                  <a
                    href='/human-resource/employee'
                    className='btn btn-active-icon-primary btn-active-text-primary'
                  >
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
                      style={{ width: '100%' }}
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
                  <label className='col-lg-4 col-form-label required fw-bold fs-6'>Outlet</label>
                  <div className='col-lg-8 fv-row'>
                    <Select isDisabled={isView === 'true' ? true : false} options={optionsOutlet} placeholder='Select Outlet' />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6'>Contract Type</label>
                  <div className='col-lg-8 fv-row'>
                    <Select isDisabled={isView === 'true' ? true : false} options={optionsContractType} placeholder='Select Contract Type' />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6'>Department</label>
                  <div className='col-lg-8 fv-row'>
                    <Select isDisabled={isView === 'true' ? true : false} options={optionsDepartment} placeholder='Select Department' />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6'>Job Title</label>
                  <div className='col-lg-8 fv-row'>
                    <Select isDisabled={isView === 'true' ? true : false} options={optionsJobTitle} placeholder='Select Job Title' />
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                    Join Date
                  </label>
                  <div className='col-lg-8 fv-row'>
                    <DateRangePicker
                      initialSettings={{
                        singleDatePicker: true,
                        showDropdowns: true,
                        startDate: moment().format('MM/dd/yyyy'),
                      }}
                      onCallback={(start) => {
                        // setForm({...form, booking_date: start})
                      }}
                    // disabled={isView === 'true' ? true : false}
                    >
                      <div className='d-flex align-items-center position-relative w-100'>
                        <input
                          type='text'
                          id='book_date'
                          className='form-control w-100 pe-10'
                          placeholder={'Select Join Date'}
                          // value={form.booking_date?.format('DD MMMM yyyy')}
                          readOnly
                        />
                        <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                      </div>
                    </DateRangePicker>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label required fw-bold fs-6'>Start / End of Contract</label>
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
                              placeholder={'Start of Contract'}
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
                        // readOnly={isView === 'true' ? true : false}
                        >
                          <div className='d-flex align-items-center position-relative w-100'>
                            <input
                              type='text'
                              id='book_date'
                              className='form-control w-100 pe-10'
                              placeholder={'End of Contract'}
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
                    Basic Sallary
                  </label>
                  <div className='col-lg-8'>
                    <div className='row'>
                      <div className='col-lg-12 fv-row'>
                        <input
                          type='number'
                          step='0.01'
                          className='form-control form-control-lg mb-3 mb-lg-0'
                          placeholder='Basic Sallary'
                          name='fName'
                          defaultValue={'1000.000'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className='row mb-6'>
                  <label className='col-lg-4 col-form-label fw-bold fs-6'>File Upload</label>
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
                        <input disabled={isView === 'true' ? true : false} type='file' name='avatar' accept='.png, .jpg, .jpeg' />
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
              </div>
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

const EditContractEmployeeWrapper: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  return (
    <>
      <PageTitle breadcrumbs={outletBreadcrumbs}>
        {isView === 'false' ? 'Edit Contract Employee' : 'Contract Employee'}
      </PageTitle>
      <EditContractEmployeePage />
    </>
  )
}

export default EditContractEmployeeWrapper
