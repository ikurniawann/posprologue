import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ChartHorizontal } from './components/ChartHorizontal'
import { LineChart } from './components/LineChart'
import { ProfileHeader } from './components/ProfileHeader'
import { SimpleLineChart } from './components/SimpleLineChart'


const KpiDetailManager = () => {
    return (
        <>
            <Routes>
                <Route element={<Outlet />}>
                    <Route index element={<Navigate to='/apps/KPI/manager' />} />
                </Route>
            </Routes>
            <div className='app-container  container-xxxl '>
                <div className='row g-5 g-xl-8'>
                    <ProfileHeader nama='Ilham Kurniawan' jabatan='Manager' targetPersen={30} foto='/media/avatars/300-6.jpg' />
                </div>

                <div className="row g-5 g-xl-8">

                    <div className="col-xl-4">

                        <div className="card card-xl-stretch mb-xl-8">
                            <div className="card-body p-0">
                                <div className="px-9 pt-7 card-rounded h-275px w-100 bg-primary">

                                    <div className="d-flex flex-stack">
                                        <h3 className="m-0 text-white fw-bold fs-3">Sales Summary</h3>

                                        <div className="ms-1">

                                            <button type="button" className="btn btn-sm btn-icon btn-color-white btn-active-white border-0 me-n3" data-kt-menu-trigger="click" data-kt-menu-placement="bottom-end">
                                                <i className="ki-duotone ki-category fs-6"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span></i>                    </button>


                                            <div className="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-800 menu-state-bg-light-primary fw-semibold w-200px py-3" data-kt-menu="true">

                                                <div className="menu-item px-3">
                                                    <div className="menu-content text-muted pb-2 px-3 fs-7 text-uppercase">
                                                        Payments
                                                    </div>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link px-3">
                                                        Create Invoice
                                                    </a>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link flex-stack px-3">
                                                        Create Payment

                                                        <span className="ms-2" data-bs-toggle="tooltip" aria-label="Specify a target name for future usage and reference" data-bs-original-title="Specify a target name for future usage and reference" data-kt-initialized="1">
                                                            <i className="ki-duotone ki-information fs-6"><span className="path1"></span><span className="path2"></span><span className="path3"></span></i>            </span>
                                                    </a>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link px-3">
                                                        Generate Bill
                                                    </a>
                                                </div>
                                                <div className="menu-item px-3" data-kt-menu-trigger="hover" data-kt-menu-placement="right-end">
                                                    <a href="#" className="menu-link px-3">
                                                        <span className="menu-title">Subscription</span>
                                                        <span className="menu-arrow"></span>
                                                    </a>

                                                    <div className="menu-sub menu-sub-dropdown w-175px py-4">
                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Plans
                                                            </a>
                                                        </div>
                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Billing
                                                            </a>
                                                        </div>
                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Statements
                                                            </a>
                                                        </div>
                                                        <div className="separator my-2"></div>
                                                        <div className="menu-item px-3">
                                                            <div className="menu-content px-3">
                                                                <label className="form-check form-switch form-check-custom form-check-solid">
                                                                    <input className="form-check-input w-30px h-20px" type="checkbox" value="1" checked name="notifications" />
                                                                    <span className="form-check-label text-muted fs-6">
                                                                        Recuring
                                                                    </span>
                                                                </label>

                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="menu-item px-3 my-1">
                                                    <a href="#" className="menu-link px-3">
                                                        Settings
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex text-center flex-column text-white pt-8">
                                        <span className="fw-semibold fs-7">Total</span>
                                        <span className="fw-bold fs-2x pt-1">Rp. 150,000,000.00</span>
                                    </div>

                                </div>



                                <div className="bg-body shadow-sm card-rounded mx-9 mb-9 px-6 py-9 position-relative" style={{ marginTop: "-100px" }}>

                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-compass fs-1"><span className="path1"></span><span className="path2"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Target</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Sales</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">200.000.000</div>

                                                <i className="ki-duotone ki-arrow-up fs-5 text-success ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-element-11 fs-1"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Actual</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Sales</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">150.000.000</div>

                                                <i className="ki-duotone ki-arrow-down fs-5 text-danger ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-graph-up fs-1"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span><span className="path5"></span><span className="path6"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">GAP</a>
                                                <div className="text-gray-400 fw-semibold fs-7">%</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">25</div>

                                                <i className="ki-duotone ki-arrow-up fs-5 text-success ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center ">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-document fs-1"><span className="path1"></span><span className="path2"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Completion</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Rate</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">75%</div>

                                                <i className="ki-duotone ki-arrow-down fs-5 text-danger ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                </div>

                            </div>

                        </div>
                    </div>

                    <div className="col-xl-4">

                        <div className="card card-xl-stretch mb-xl-8">
                            <div className="card-body p-0">
                                <div className="px-9 pt-7 card-rounded h-275px w-100 bg-success">

                                    <div className="d-flex flex-stack">
                                        <h3 className="m-0 text-white fw-bold fs-3">Treatment Summary</h3>

                                        <div className="ms-1">

                                            <button type="button" className="btn btn-sm btn-icon btn-color-white btn-active-white border-0 me-n3" data-kt-menu-trigger="click" data-kt-menu-placement="bottom-end">
                                                <i className="ki-duotone ki-category fs-6"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span></i>                    </button>


                                            <div className="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-800 menu-state-bg-light-primary fw-semibold w-200px py-3" data-kt-menu="true">

                                                <div className="menu-item px-3">
                                                    <div className="menu-content text-muted pb-2 px-3 fs-7 text-uppercase">
                                                        Payments
                                                    </div>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link px-3">
                                                        Create Invoice
                                                    </a>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link flex-stack px-3">
                                                        Create Payment

                                                        <span className="ms-2" data-bs-toggle="tooltip" aria-label="Specify a target name for future usage and reference" data-bs-original-title="Specify a target name for future usage and reference" data-kt-initialized="1">
                                                            <i className="ki-duotone ki-information fs-6"><span className="path1"></span><span className="path2"></span><span className="path3"></span></i>            </span>
                                                    </a>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link px-3">
                                                        Generate Bill
                                                    </a>
                                                </div>



                                                <div className="menu-item px-3" data-kt-menu-trigger="hover" data-kt-menu-placement="right-end">
                                                    <a href="#" className="menu-link px-3">
                                                        <span className="menu-title">Subscription</span>
                                                        <span className="menu-arrow"></span>
                                                    </a>

                                                    <div className="menu-sub menu-sub-dropdown w-175px py-4">

                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Plans
                                                            </a>
                                                        </div>



                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Billing
                                                            </a>
                                                        </div>



                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Statements
                                                            </a>
                                                        </div>


                                                        <div className="separator my-2"></div>


                                                        <div className="menu-item px-3">
                                                            <div className="menu-content px-3">
                                                                <label className="form-check form-switch form-check-custom form-check-solid">

                                                                    <input className="form-check-input w-30px h-20px" type="checkbox" value="1" checked name="notifications" />



                                                                    <span className="form-check-label text-muted fs-6">
                                                                        Recuring
                                                                    </span>

                                                                </label>

                                                            </div>
                                                        </div>

                                                    </div>

                                                </div>



                                                <div className="menu-item px-3 my-1">
                                                    <a href="#" className="menu-link px-3">
                                                        Settings
                                                    </a>
                                                </div>

                                            </div>
                                        </div>
                                    </div>


                                    <div className="d-flex text-center flex-column text-white pt-8">
                                        <span className="fw-semibold fs-7">Total</span>
                                        <span className="fw-bold fs-2x pt-1">350</span>
                                    </div>

                                </div>



                                <div className="bg-body shadow-sm card-rounded mx-9 mb-9 px-6 py-9 position-relative z-index-1" style={{ marginTop: "-100px" }}>

                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-compass fs-1"><span className="path1"></span><span className="path2"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Target</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Treatment</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">80</div>

                                                <i className="ki-duotone ki-arrow-up fs-5 text-success ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-element-11 fs-1"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Actual</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Treatment</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">70</div>

                                                <i className="ki-duotone ki-arrow-down fs-5 text-danger ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-graph-up fs-1"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span><span className="path5"></span><span className="path6"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">GAP</a>
                                                <div className="text-gray-400 fw-semibold fs-7">%</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">10</div>

                                                <i className="ki-duotone ki-arrow-up fs-5 text-success ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center ">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-document fs-1"><span className="path1"></span><span className="path2"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Completion</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Rate</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">87.5%</div>

                                                <i className="ki-duotone ki-arrow-down fs-5 text-danger ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                </div>

                            </div>

                        </div>
                    </div>

                    <div className="col-xl-4">

                        <div className="card card-xl-stretch mb-5 mb-xl-8">
                            <div className="card-body p-0">
                                <div className="px-9 pt-7 card-rounded h-275px w-100 bg-danger">

                                    <div className="d-flex flex-stack">
                                        <h3 className="m-0 text-white fw-bold fs-3">Working Hour Summary</h3>

                                        <div className="ms-1">

                                            <button type="button" className="btn btn-sm btn-icon btn-color-white btn-active-white border-0 me-n3" data-kt-menu-trigger="click" data-kt-menu-placement="bottom-end">
                                                <i className="ki-duotone ki-category fs-6"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span></i>                    </button>


                                            <div className="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-800 menu-state-bg-light-primary fw-semibold w-200px py-3" data-kt-menu="true">

                                                <div className="menu-item px-3">
                                                    <div className="menu-content text-muted pb-2 px-3 fs-7 text-uppercase">
                                                        Payments
                                                    </div>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link px-3">
                                                        Create Invoice
                                                    </a>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link flex-stack px-3">
                                                        Create Payment

                                                        <span className="ms-2" data-bs-toggle="tooltip" aria-label="Specify a target name for future usage and reference" data-bs-original-title="Specify a target name for future usage and reference" data-kt-initialized="1">
                                                            <i className="ki-duotone ki-information fs-6"><span className="path1"></span><span className="path2"></span><span className="path3"></span></i>            </span>
                                                    </a>
                                                </div>



                                                <div className="menu-item px-3">
                                                    <a href="#" className="menu-link px-3">
                                                        Generate Bill
                                                    </a>
                                                </div>



                                                <div className="menu-item px-3" data-kt-menu-trigger="hover" data-kt-menu-placement="right-end">
                                                    <a href="#" className="menu-link px-3">
                                                        <span className="menu-title">Subscription</span>
                                                        <span className="menu-arrow"></span>
                                                    </a>

                                                    <div className="menu-sub menu-sub-dropdown w-175px py-4">

                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Plans
                                                            </a>
                                                        </div>



                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Billing
                                                            </a>
                                                        </div>



                                                        <div className="menu-item px-3">
                                                            <a href="#" className="menu-link px-3">
                                                                Statements
                                                            </a>
                                                        </div>


                                                        <div className="separator my-2"></div>


                                                        <div className="menu-item px-3">
                                                            <div className="menu-content px-3">
                                                                <label className="form-check form-switch form-check-custom form-check-solid">
                                                                    <input className="form-check-input w-30px h-20px" type="checkbox" value="1" checked name="notifications" />



                                                                    <span className="form-check-label text-muted fs-6">
                                                                        Recuring
                                                                    </span>

                                                                </label>

                                                            </div>
                                                        </div>

                                                    </div>

                                                </div>



                                                <div className="menu-item px-3 my-1">
                                                    <a href="#" className="menu-link px-3">
                                                        Settings
                                                    </a>
                                                </div>

                                            </div>
                                        </div>
                                    </div>


                                    <div className="d-flex text-center flex-column text-white pt-8">
                                        <span className="fw-semibold fs-7">Total</span>
                                        <span className="fw-bold fs-2x pt-1">160</span>
                                    </div>

                                </div>



                                <div className="bg-body shadow-sm card-rounded mx-9 mb-9 px-6 py-9 position-relative z-index-1" style={{ marginTop: "-100px" }}>

                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-compass fs-1"><span className="path1"></span><span className="path2"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Target</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Working Hour</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">100</div>

                                                <i className="ki-duotone ki-arrow-up fs-5 text-success ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-element-11 fs-1"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Actual</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Working Hour</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">90</div>

                                                <i className="ki-duotone ki-arrow-down fs-5 text-danger ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center mb-6">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-graph-up fs-1"><span className="path1"></span><span className="path2"></span><span className="path3"></span><span className="path4"></span><span className="path5"></span><span className="path6"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">GAP</a>
                                                <div className="text-gray-400 fw-semibold fs-7">%</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">10</div>

                                                <i className="ki-duotone ki-arrow-up fs-5 text-success ms-1"><span className="path1"></span><span className="path2"></span></i>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="d-flex align-items-center ">

                                        <div className="symbol symbol-45px w-40px me-5">
                                            <span className="symbol-label bg-lighten">
                                                <i className="ki-duotone ki-document fs-1"><span className="path1"></span><span className="path2"></span></i>
                                            </span>
                                        </div>



                                        <div className="d-flex align-items-center flex-wrap w-100">

                                            <div className="mb-1 pe-3 flex-grow-1">
                                                <a href="#" className="fs-5 text-gray-800 text-hover-primary fw-bold">Completion</a>
                                                <div className="text-gray-400 fw-semibold fs-7">Rate</div>
                                            </div>



                                            <div className="d-flex align-items-center">
                                                <div className="fw-bold fs-5 text-gray-800 pe-1">90%</div>

                                                <i className="ki-duotone ki-arrow-down fs-5 text-danger ms-1"><span className="path1"></span><span className="path2"></span></i>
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
                        <SimpleLineChart className='card-xl-stretch mb-xl-8' chartHeight='250px' chartColor='primary' area='WIB' total='370.000.000' />
                    </div>
                    <div className='col-xl-4'>
                        <SimpleLineChart className='card-xl-stretch mb-xl-8' chartHeight='250px' chartColor='success' area='WITA' total='242.500.000' />
                    </div>
                    <div className='col-xl-4'>
                        <SimpleLineChart className='card-xl-stretch mb-xl-8' chartHeight='250px' chartColor='danger' area='WIT' total='197.800.000' />
                    </div>
                </div>

                <div className='row g-5 g-xl-8'>
                    <div className="col-xl-12">
                        <ChartHorizontal className='card-flush' category='City' />

                    </div>
                </div>
                <div className='row g-5 g-xl-8 pt-10'>
                    <div className="col-xl-12">
                        <ChartHorizontal className='card-flush' category='Outlet' />

                    </div>
                </div>

            </div>
        </>
    )
}

export default KpiDetailManager
