import { Navigate, Outlet, Route, Routes } from 'react-router-dom'

import DateRangePicker from 'react-bootstrap-daterangepicker'
import { ProgressChart } from './components/ProgressChart'
import moment, { Moment } from 'moment'
import Select, { components } from 'react-select'

const optionsMonth = [
    { value: 'Januari', label: 'Januari' },
    { value: 'Februari', label: 'Februari' },
    { value: 'Maret', label: 'Maret' },
    { value: 'April', label: 'April' },
    { value: 'Mei', label: 'Mei' },
    { value: 'Juni', label: 'Juni' },
    { value: 'Juli', label: 'Juli' },
    { value: 'Agustus', label: 'Agustus' },
    { value: 'September', label: 'September' },
    { value: 'Oktober', label: 'Oktober' },
    { value: 'November', label: 'November' },
    { value: 'Desember', label: 'Desember' },
]

const optionsYear = [
    { value: '2023', label: '2023' },
    { value: '2022', label: '2022' },
    { value: '2021', label: '2021' },
    { value: '2020', label: '2020' },
]

const KpiDashboard = () => {
    return (
        <>
            <div className='app-container  container-xxxl '>
                <div className='row g-5 g-xl-8 pb-10'>
                    <div className='col-xl-2'>
                        <Select options={optionsMonth} placeholder='Month' />
                    </div>
                    <div className='col-xl-2'>
                        <Select options={optionsYear} placeholder='Year' />
                    </div>
                </div>
                <div className='row g-5 g-xl-8'>
                    <div className='col-xl-4'>
                        <div className='card card-xl-stretch mb-xl-8'>
                            <div className='card-body p-0'>
                                <div className='px-9 pt-7 card-rounded h-275px w-100 bg-primary'>
                                    <div className='d-flex flex-stack'>
                                        <h3 className='m-0 text-white fw-bold fs-3'>Sales Summary</h3>

                                        <div className='ms-1'>
                                            <button
                                                type='button'
                                                className='btn btn-sm btn-icon btn-color-white btn-active-white border-0 me-n3'
                                                data-kt-menu-trigger='click'
                                                data-kt-menu-placement='bottom-end'
                                            >
                                                <i className='ki-duotone ki-category fs-6'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                </i>{' '}
                                            </button>

                                            <div
                                                className='menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-800 menu-state-bg-light-primary fw-semibold w-200px py-3'
                                                data-kt-menu='true'
                                            >
                                                <div className='menu-item px-3'>
                                                    <div className='menu-content text-muted pb-2 px-3 fs-7 text-uppercase'>
                                                        Payments
                                                    </div>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Create Invoice
                                                    </a>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link flex-stack px-3'>
                                                        Create Payment
                                                        <span
                                                            className='ms-2'
                                                            data-bs-toggle='tooltip'
                                                            aria-label='Specify a target name for future usage and reference'
                                                            data-bs-original-title='Specify a target name for future usage and reference'
                                                            data-kt-initialized='1'
                                                        >
                                                            <i className='ki-duotone ki-information fs-6'>
                                                                <span className='path1'></span>
                                                                <span className='path2'></span>
                                                                <span className='path3'></span>
                                                            </i>{' '}
                                                        </span>
                                                    </a>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Generate Bill
                                                    </a>
                                                </div>
                                                <div
                                                    className='menu-item px-3'
                                                    data-kt-menu-trigger='hover'
                                                    data-kt-menu-placement='right-end'
                                                >
                                                    <a href='#' className='menu-link px-3'>
                                                        <span className='menu-title'>Subscription</span>
                                                        <span className='menu-arrow'></span>
                                                    </a>

                                                    <div className='menu-sub menu-sub-dropdown w-175px py-4'>
                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Plans
                                                            </a>
                                                        </div>
                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Billing
                                                            </a>
                                                        </div>
                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Statements
                                                            </a>
                                                        </div>
                                                        <div className='separator my-2'></div>
                                                        <div className='menu-item px-3'>
                                                            <div className='menu-content px-3'>
                                                                <label className='form-check form-switch form-check-custom form-check-solid'>
                                                                    <input
                                                                        className='form-check-input w-30px h-20px'
                                                                        type='checkbox'
                                                                        value='1'
                                                                        checked
                                                                        name='notifications'
                                                                    />
                                                                    <span className='form-check-label text-muted fs-6'>Recuring</span>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='menu-item px-3 my-1'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Settings
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='d-flex text-center flex-column text-white pt-8'>
                                        <span className='fw-semibold fs-7'>Total</span>
                                        <span className='fw-bold fs-2x pt-1'>Rp. 150,000,000.00</span>
                                    </div>
                                </div>

                                <div
                                    className='bg-body shadow-sm card-rounded mx-9 mb-9 px-6 py-9 position-relative'
                                    style={{ marginTop: '-100px' }}
                                >
                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-compass fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Target
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Sales</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>200.000.000</div>

                                                <i className='ki-duotone ki-arrow-up fs-5 text-success ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-element-11 fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Actual
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Sales</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>150.000.000</div>

                                                <i className='ki-duotone ki-arrow-down fs-5 text-danger ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-graph-up fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                    <span className='path5'></span>
                                                    <span className='path6'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    GAP
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>%</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>25</div>

                                                <i className='ki-duotone ki-arrow-up fs-5 text-success ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center '>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-document fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Completion
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Rate</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>75%</div>

                                                <i className='ki-duotone ki-arrow-down fs-5 text-danger ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-xl-4'>
                        <div className='card card-xl-stretch mb-xl-8'>
                            <div className='card-body p-0'>
                                <div className='px-9 pt-7 card-rounded h-275px w-100 bg-success'>
                                    <div className='d-flex flex-stack'>
                                        <h3 className='m-0 text-white fw-bold fs-3'>Treatment Summary</h3>

                                        <div className='ms-1'>
                                            <button
                                                type='button'
                                                className='btn btn-sm btn-icon btn-color-white btn-active-white border-0 me-n3'
                                                data-kt-menu-trigger='click'
                                                data-kt-menu-placement='bottom-end'
                                            >
                                                <i className='ki-duotone ki-category fs-6'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                </i>{' '}
                                            </button>

                                            <div
                                                className='menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-800 menu-state-bg-light-primary fw-semibold w-200px py-3'
                                                data-kt-menu='true'
                                            >
                                                <div className='menu-item px-3'>
                                                    <div className='menu-content text-muted pb-2 px-3 fs-7 text-uppercase'>
                                                        Payments
                                                    </div>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Create Invoice
                                                    </a>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link flex-stack px-3'>
                                                        Create Payment
                                                        <span
                                                            className='ms-2'
                                                            data-bs-toggle='tooltip'
                                                            aria-label='Specify a target name for future usage and reference'
                                                            data-bs-original-title='Specify a target name for future usage and reference'
                                                            data-kt-initialized='1'
                                                        >
                                                            <i className='ki-duotone ki-information fs-6'>
                                                                <span className='path1'></span>
                                                                <span className='path2'></span>
                                                                <span className='path3'></span>
                                                            </i>{' '}
                                                        </span>
                                                    </a>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Generate Bill
                                                    </a>
                                                </div>

                                                <div
                                                    className='menu-item px-3'
                                                    data-kt-menu-trigger='hover'
                                                    data-kt-menu-placement='right-end'
                                                >
                                                    <a href='#' className='menu-link px-3'>
                                                        <span className='menu-title'>Subscription</span>
                                                        <span className='menu-arrow'></span>
                                                    </a>

                                                    <div className='menu-sub menu-sub-dropdown w-175px py-4'>
                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Plans
                                                            </a>
                                                        </div>

                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Billing
                                                            </a>
                                                        </div>

                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Statements
                                                            </a>
                                                        </div>

                                                        <div className='separator my-2'></div>

                                                        <div className='menu-item px-3'>
                                                            <div className='menu-content px-3'>
                                                                <label className='form-check form-switch form-check-custom form-check-solid'>
                                                                    <input
                                                                        className='form-check-input w-30px h-20px'
                                                                        type='checkbox'
                                                                        value='1'
                                                                        checked
                                                                        name='notifications'
                                                                    />

                                                                    <span className='form-check-label text-muted fs-6'>Recuring</span>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className='menu-item px-3 my-1'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Settings
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex text-center flex-column text-white pt-8'>
                                        <span className='fw-semibold fs-7'>Total</span>
                                        <span className='fw-bold fs-2x pt-1'>350</span>
                                    </div>
                                </div>

                                <div
                                    className='bg-body shadow-sm card-rounded mx-9 mb-9 px-6 py-9 position-relative z-index-1'
                                    style={{ marginTop: '-100px' }}
                                >
                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-compass fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Target
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Treatment</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>80</div>

                                                <i className='ki-duotone ki-arrow-up fs-5 text-success ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-element-11 fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Actual
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Treatment</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>70</div>

                                                <i className='ki-duotone ki-arrow-down fs-5 text-danger ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-graph-up fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                    <span className='path5'></span>
                                                    <span className='path6'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    GAP
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>%</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>10</div>

                                                <i className='ki-duotone ki-arrow-up fs-5 text-success ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center '>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-document fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Completion
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Rate</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>87.5%</div>

                                                <i className='ki-duotone ki-arrow-down fs-5 text-danger ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-xl-4'>
                        <div className='card card-xl-stretch mb-5 mb-xl-8'>
                            <div className='card-body p-0'>
                                <div className='px-9 pt-7 card-rounded h-275px w-100 bg-danger'>
                                    <div className='d-flex flex-stack'>
                                        <h3 className='m-0 text-white fw-bold fs-3'>Working Hour Summary</h3>

                                        <div className='ms-1'>
                                            <button
                                                type='button'
                                                className='btn btn-sm btn-icon btn-color-white btn-active-white border-0 me-n3'
                                                data-kt-menu-trigger='click'
                                                data-kt-menu-placement='bottom-end'
                                            >
                                                <i className='ki-duotone ki-category fs-6'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                </i>{' '}
                                            </button>

                                            <div
                                                className='menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-800 menu-state-bg-light-primary fw-semibold w-200px py-3'
                                                data-kt-menu='true'
                                            >
                                                <div className='menu-item px-3'>
                                                    <div className='menu-content text-muted pb-2 px-3 fs-7 text-uppercase'>
                                                        Payments
                                                    </div>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Create Invoice
                                                    </a>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link flex-stack px-3'>
                                                        Create Payment
                                                        <span
                                                            className='ms-2'
                                                            data-bs-toggle='tooltip'
                                                            aria-label='Specify a target name for future usage and reference'
                                                            data-bs-original-title='Specify a target name for future usage and reference'
                                                            data-kt-initialized='1'
                                                        >
                                                            <i className='ki-duotone ki-information fs-6'>
                                                                <span className='path1'></span>
                                                                <span className='path2'></span>
                                                                <span className='path3'></span>
                                                            </i>{' '}
                                                        </span>
                                                    </a>
                                                </div>

                                                <div className='menu-item px-3'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Generate Bill
                                                    </a>
                                                </div>

                                                <div
                                                    className='menu-item px-3'
                                                    data-kt-menu-trigger='hover'
                                                    data-kt-menu-placement='right-end'
                                                >
                                                    <a href='#' className='menu-link px-3'>
                                                        <span className='menu-title'>Subscription</span>
                                                        <span className='menu-arrow'></span>
                                                    </a>

                                                    <div className='menu-sub menu-sub-dropdown w-175px py-4'>
                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Plans
                                                            </a>
                                                        </div>

                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Billing
                                                            </a>
                                                        </div>

                                                        <div className='menu-item px-3'>
                                                            <a href='#' className='menu-link px-3'>
                                                                Statements
                                                            </a>
                                                        </div>

                                                        <div className='separator my-2'></div>

                                                        <div className='menu-item px-3'>
                                                            <div className='menu-content px-3'>
                                                                <label className='form-check form-switch form-check-custom form-check-solid'>
                                                                    <input
                                                                        className='form-check-input w-30px h-20px'
                                                                        type='checkbox'
                                                                        value='1'
                                                                        checked
                                                                        name='notifications'
                                                                    />

                                                                    <span className='form-check-label text-muted fs-6'>Recuring</span>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className='menu-item px-3 my-1'>
                                                    <a href='#' className='menu-link px-3'>
                                                        Settings
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex text-center flex-column text-white pt-8'>
                                        <span className='fw-semibold fs-7'>Total</span>
                                        <span className='fw-bold fs-2x pt-1'>160</span>
                                    </div>
                                </div>

                                <div
                                    className='bg-body shadow-sm card-rounded mx-9 mb-9 px-6 py-9 position-relative z-index-1'
                                    style={{ marginTop: '-100px' }}
                                >
                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-compass fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Target
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Working Hour</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>100</div>

                                                <i className='ki-duotone ki-arrow-up fs-5 text-success ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-element-11 fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Actual
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Working Hour</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>90</div>

                                                <i className='ki-duotone ki-arrow-down fs-5 text-danger ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center mb-6'>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-graph-up fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                    <span className='path3'></span>
                                                    <span className='path4'></span>
                                                    <span className='path5'></span>
                                                    <span className='path6'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    GAP
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>%</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>10</div>

                                                <i className='ki-duotone ki-arrow-up fs-5 text-success ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='d-flex align-items-center '>
                                        <div className='symbol symbol-45px w-40px me-5'>
                                            <span className='symbol-label bg-lighten'>
                                                <i className='ki-duotone ki-document fs-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </span>
                                        </div>

                                        <div className='d-flex align-items-center flex-wrap w-100'>
                                            <div className='mb-1 pe-3 flex-grow-1'>
                                                <a href='#' className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                                                    Completion
                                                </a>
                                                <div className='text-gray-400 fw-semibold fs-7'>Rate</div>
                                            </div>

                                            <div className='d-flex align-items-center'>
                                                <div className='fw-bold fs-5 text-gray-800 pe-1'>90%</div>

                                                <i className='ki-duotone ki-arrow-down fs-5 text-danger ms-1'>
                                                    <span className='path1'></span>
                                                    <span className='path2'></span>
                                                </i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='row g-5 g-xl-8'>
                    <div className='col-xl-4'>
                        <ProgressChart
                            className='primary'
                            chartColor='primary'
                            chartHeight=''
                            title='Sales'
                            subTitle='sales'
                            bar={40}
                        />
                    </div>

                    <div className='col-xl-4'>
                        <ProgressChart
                            className='success'
                            chartColor='success'
                            chartHeight=''
                            title='Treatments'
                            subTitle='treatments'
                            bar={65}
                        />
                    </div>

                    <div className='col-xl-4'>
                        <ProgressChart
                            className='danger'
                            chartColor='danger'
                            chartHeight=''
                            title='Working Hour'
                            subTitle='working hour'
                            bar={86}
                        />
                    </div>
                </div>

                <div className='row g-5 g-xl-8 pt-10'>
                    <div className='col-xl-6'>
                        <div className='card card-flush h-xl-100'>
                            <div className='card-header pt-7'>
                                <h3 className='card-title align-items-start flex-column'>
                                    <span className='card-label fw-bold text-gray-800'>Employee</span>

                                    <span className='text-gray-400 mt-1 fw-semibold fs-6'>List of Employees</span>
                                </h3>

                                <div className='card-toolbar'>
                                    <div className='card-toolbar'>
                                        <input
                                            type='text'
                                            data-kt-user-table-filter='search'
                                            className='form-control form-control-solid w-250px ps-14'
                                            placeholder='Search user'
                                            value=''
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className='card-body pt-3 pb-4'>
                                <div className='table-responsive'>
                                    <table className='table table-row-dashed align-middle gs-0 gy-4 my-0'>
                                        <thead>
                                            <tr className='fs-7 fw-bold text-gray-500 border-bottom-0'>
                                                <th className='p-0 min-w-200px'></th>
                                                <th className='p-0 min-w-150px'></th>
                                                <th className='p-0 min-w-125px'></th>
                                                <th className='p-0 min-w-100px'></th>
                                                <th className='p-0 w-50px'></th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >
                                                                Ronald Johan
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>
                                                                Human Capital & GA Corporate
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>5.830.000</span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        28
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating: 4.7
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >
                                                                Zuhri Leon Aguta
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>
                                                                Direktur Operasional
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        28.000.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        120
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating: 4.6
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >
                                                                Miming Naomi
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>
                                                                Supervisor
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        Rp. 9.300.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        67
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating: 4.5
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >
                                                                Sischa Nov
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>
                                                            Supervisor
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        Rp. 8.150.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        51
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label '>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating : 4
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >
                                                                Vera Indriyani
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>
                                                               Therapist
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        Rp. 15.500.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        70
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating: 4.8
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-xl-6'>
                        <div className='card card-flush h-xl-100'>
                            <div className='card-header pt-7'>
                                <h3 className='card-title align-items-start flex-column'>
                                    <span className='card-label fw-bold text-gray-800'>Top Therapist</span>

                                    <span className='text-gray-400 mt-1 fw-semibold fs-6'>Top 10</span>
                                </h3>

                                <div className='card-toolbar'>
                                    <input
                                        type='text'
                                        data-kt-user-table-filter='search'
                                        className='form-control form-control-solid w-250px ps-14'
                                        placeholder='Search user'
                                        value=''
                                    />
                                </div>
                            </div>

                            <div className='card-body pt-3 pb-4'>
                                <div className='table-responsive'>
                                    <table className='table table-row-dashed align-middle gs-0 gy-4 my-0'>
                                        <thead>
                                            <tr className='fs-7 fw-bold text-gray-500 border-bottom-0'>
                                                <th className='p-0 min-w-200px'></th>
                                                <th className='p-0 min-w-150px'></th>
                                                <th className='p-0 min-w-125px'></th>
                                                <th className='p-0 min-w-100px'></th>
                                                <th className='p-0 w-50px'></th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >
                                                                Vera Indriyani
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>

                                                                RA Premiere Simatupang
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        Rp. 115.830.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        178
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating: 4.7
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >
                                                                Fitri Harjati
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>
                                                                Aston Simatupang
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        Rp. 98.000.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        130
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating: 4.6
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >

                                                                Virna Ria Zalda
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>

                                                                Ra Suite Simatupang
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        Rp. 79.300.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        110
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating: 4.5
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >

                                                                Lisdawati
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>

                                                                Mercure Jakarta Simatupang
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        Rp. 48.150.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        75
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label '>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating : 4
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='symbol symbol-circle symbol-40px me-3'>
                                                            <img
                                                                src={process.env.PUBLIC_URL + '/media/logos/logo-square.png'}
                                                                className=''
                                                                alt=''
                                                            />
                                                        </div>

                                                        <div className='d-flex justify-content-start flex-column'>
                                                            <a
                                                                href='#'
                                                                className='text-gray-800 fw-bold text-hover-primary mb-1 fs-6'
                                                            >
                                                                Lina
                                                            </a>
                                                            <span className='text-gray-400 fw-semibold d-block fs-7'>
                                                                Aston Simatupang
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className='text-end'>
                                                    <span className='text-gray-800 fw-bold d-block mb-1 fs-6'>
                                                        Rp. 15.500.000
                                                    </span>
                                                    <span className='fw-semibold text-gray-400 d-block'>Sales</span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='text-gray-800 fw-bold text-hover-primary d-block mb-1 fs-6'
                                                    >
                                                        40
                                                    </a>
                                                    <span className='text-gray-400 fw-semibold d-block fs-7'>Treatments</span>
                                                </td>

                                                <td className='float-end text-end border-0'>
                                                    <div className='rating'>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                        <div className='rating-label checked'>
                                                            <i className='ki-duotone ki-star fs-6'></i>{' '}
                                                        </div>
                                                    </div>

                                                    <span className='text-gray-400 fw-semibold d-block fs-7 mt-1'>
                                                        Rating: 4.8
                                                    </span>
                                                </td>

                                                <td className='text-end'>
                                                    <a
                                                        href='#'
                                                        className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-25px h-25px'
                                                    >
                                                        <i className='ki-duotone ki-black-right fs-2 text-gray-500'></i>{' '}
                                                    </a>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default KpiDashboard
