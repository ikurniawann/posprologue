/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useRef } from 'react'
import Select, { components } from 'react-select'
import { toAbsoluteUrl } from '../../../../_metronic/helpers'

type Props = {
    jabatan: string,
    nama: string,
    targetPersen: number,
    foto: string,
}

const ProfileHeader: React.FC<Props> = ({jabatan, nama, targetPersen, foto}) => {

    const ProgressLine = {
        "role": "progressbar",
        "aria-valuenow": "50",
        "aria-valuemin": "0",
        "ria-valuemax": "100"
    }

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

    return (
        <div className="card mb-5 mb-xl-10">
            <div className="card-body pt-9 pb-0">

                <div className="d-flex flex-wrap flex-sm-nowrap">

                    <div className="me-7 mb-4">
                        <div className="symbol symbol-100px symbol-lg-160px symbol-fixed position-relative">
                            <img src={toAbsoluteUrl(foto)}alt="image" />
                            <div className="position-absolute translate-middle bottom-0 start-100 mb-6 bg-success rounded-circle border border-4 border-body h-20px w-20px"></div>
                        </div>
                    </div>

                    <div className="flex-grow-1">

                        <div className="d-flex justify-content-between align-items-start flex-wrap mb-2">

                            <div className="d-flex flex-column">

                                <div className="d-flex align-items-center mb-2">
                                    <a href="#" className="text-gray-900 text-hover-primary fs-2 fw-bold me-1">{nama}</a>
                                    <a href="#"><i className="ki-duotone ki-verify fs-1 text-primary me-2"><span className="path1"></span><span className="path2"></span></i></a>
                                    <a href="#"><h2 className='mr-1 badge badge-success'>{jabatan}</h2></a>
                                </div>
                                <div className="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                                    <a href="#" className="d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2">
                                        <i className="ki-duotone ki-abstract-36 fs-4 me-1"><span className="path1"></span><span className="path2"></span><span className="path3"></span></i>Alaya Spa
                                    </a>
                                    <a href="#" className="d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2">
                                        <i className="ki-duotone ki-home-1 fs-4 me-1"><span className="path1"></span><span className="path2"></span></i>Outlet Hotel Grand Dafam
                                    </a>
                                    <a href="#" className="d-flex align-items-center text-gray-400 text-hover-primary mb-2">
                                        <i className="ki-duotone ki-geolocation fs-4"><span className="path1"></span><span className="path2"></span></i>Jl. Sukasenang no 192, Surabaya
                                    </a>
                                </div>

                            </div>

                            <div className="d-flex my-4">
                                <div className="me-2"><Select options={optionsMonth} placeholder="Month" /></div>
                                <div className="me-2"><Select options={optionsYear} placeholder="Year" /></div>
                                <button className="btn btn-sm btn-primary" data-bs-toggle="modal">SEARCH</button>

                            </div>

                        </div>



                        <div className="d-flex flex-wrap flex-stack">

                            <div className="d-flex flex-column flex-grow-1 pe-8">

                                <div className="d-flex flex-wrap">



                                    <div className="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3">

                                        <div className="d-flex align-items-center">
                                            <i className="ki-duotone ki-tag fs-3 text-primary me-2"><span className="path1"></span><span className="path2"></span></i>
                                            <div className="fs-2 fw-bold counted" data-kt-countup="true" data-kt-countup-value="80" data-kt-initialized="1">Rp. 100.000.000</div>
                                        </div>



                                        <div className="fw-semibold fs-6 text-gray-400">Monthly Target</div>

                                    </div>

                                    <div className="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3">

                                        <div className="d-flex align-items-center">
                                            <i className="ki-duotone ki-arrow-down fs-3 text-danger me-2"><span className="path1"></span><span className="path2"></span></i>
                                            <div className="fs-2 fw-bold counted" data-kt-countup="true" data-kt-countup-value="4500" data-kt-countup-prefix="Rp" data-kt-initialized="1">Rp. 60.000.000</div>
                                        </div>



                                        <div className="fw-semibold fs-6 text-gray-400">Pencapaian</div>

                                    </div>



                                    <div className="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3">

                                        <div className="d-flex align-items-center">
                                            <i className="ki-duotone ki-arrow-down fs-3 text-danger me-2"><span className="path1"></span><span className="path2"></span></i>
                                            <div className="fs-2 fw-bold counted" data-kt-countup="true" data-kt-countup-value="60" data-kt-countup-prefix="%" data-kt-initialized="1">{targetPersen}</div>
                                        </div>



                                        <div className="fw-semibold fs-6 text-gray-400">Persentase</div>

                                    </div>

                                </div>

                            </div>



                            <div className="d-flex align-items-center w-200px w-sm-300px flex-column mt-3">
                                <div className="d-flex justify-content-between w-100 mt-auto mb-2">
                                    <span className="fw-semibold fs-6 text-gray-400">Target Compleation</span>
                                    <span className="fw-bold fs-6">{targetPersen}%</span>
                                </div>

                                <div className="h-5px mx-3 w-100 bg-light mb-3">
                                    <div className='progress h-5px w-100'>
                                        <div
                                            className={`progress-bar ${targetPersen < 50 ? 'bg-danger' : 'bg-success'}`}
                                            role='progressbar'
                                            style={{ width: targetPersen+'%' }}
                                        ></div>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>



                <ul className="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold">

                    <li className="nav-item mt-2">
                        <a className="nav-link text-active-primary ms-0 me-10 py-5 active" href="/metronic8/demo1/../demo1/account/overview.html">
                            Overview                    </a>
                    </li>


                    <li className="nav-item mt-2">
                        <a className="nav-link text-active-primary ms-0 me-10 py-5 " href="/apps/KPI/manager/detail">
                            Detail                    </a>
                    </li>

                </ul>

            </div>
        </div>
    )
}

export { ProfileHeader }
