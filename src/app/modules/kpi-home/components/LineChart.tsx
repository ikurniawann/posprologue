/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useRef } from 'react'
import ApexCharts, { ApexOptions } from 'apexcharts'
import { getCSS, getCSSVariableValue } from '../../../../_metronic/assets/ts/_utils'
import { useThemeMode } from '../../../../_metronic/partials'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment, { Moment } from 'moment'

type Props = {
    className: string
}

const LineChart: React.FC<Props> = ({ className }) => {
    const chartRef = useRef<HTMLDivElement | null>(null)
    const { mode } = useThemeMode()
    const refreshMode = () => {
        if (!chartRef.current) {
            return
        }

        const height = parseInt(getCSS(chartRef.current, 'height'))

        const chart = new ApexCharts(chartRef.current, getChartOptions(height))
        if (chart) {
            chart.render()
        }

        return chart
    }

    useEffect(() => {
        const chart = refreshMode()

        return () => {
            if (chart) {
                chart.destroy()
            }
        }
    }, [chartRef, mode])

    return (
        <div className={`card ${className}`}>
            {/* begin::Header */}
            <div className='card-header border-0 pt-5'>
                <h3 className='card-title align-items-start flex-column'>
                    <span className='card-label fw-bold fs-3 mb-1'>Daily Sales</span>
                </h3>

                {/* begin::Toolbar */}
                <div className='card-toolbar' data-kt-buttons='true'>
                    <DateRangePicker
                        initialSettings={{
                            singleDatePicker: true,
                            showDropdowns: true,
                            startDate: moment().format('MM/DD/yyyy'),
                        }}
                    >
                        <div className='d-flex align-items-center position-relative w-100'>
                            <input
                                type='text'
                                id='book_date'
                                className='form-control form-control-solid w-100 pe-10'
                                placeholder={moment().format('MMMM yyyy')}
                                readOnly
                            />
                            <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                        </div>
                    </DateRangePicker>
                </div>
                {/* end::Toolbar */}
            </div>
            {/* end::Header */}

            {/* begin::Body */}
            <div className='card-body'>
                <div className="d-flex flex-wrap d-grid gap-5 px-9 mb-5">

                    <div className="me-md-2">

                        <div className="d-flex mb-2">
                            <span className="fs-4 fw-semibold text-gray-400 me-1">Rp.</span>
                            <span className="fs-2hx fw-bold text-gray-800 me-2 lh-1 ls-n2">12,706</span>
                        </div>



                        <span className="fs-6 fw-semibold text-gray-400">Targets for April</span>

                    </div>



                    <div className="border-start-dashed border-end-dashed border-start border-end border-gray-300 px-5 ps-md-10 pe-md-7 me-md-5">

                        <div className="d-flex mb-2">
                            <span className="fs-4 fw-semibold text-gray-400 me-1">Rp.</span>
                            <span className="fs-2hx fw-bold text-gray-800 me-2 lh-1 ls-n2">8,035</span>
                        </div>



                        <span className="fs-6 fw-semibold text-gray-400">Actual for April</span>

                    </div>



                    <div className="m-0">

                        <div className="d-flex align-items-center mb-2">

                            <span className="fs-4 fw-semibold text-gray-400 align-self-start me-1">Rp.</span>



                            <span className="fs-2hx fw-bold text-gray-800 me-2 lh-1 ls-n2">4,684</span>



                            <span className="badge badge-light-success fs-base">
                                <i className="ki-duotone ki-black-up fs-7 text-success ms-n1"></i>                        4.5%
                            </span>

                        </div>



                        <span className="fs-6 fw-semibold text-gray-400">GAP</span>

                    </div>

                </div>
                {/* begin::Chart */}
                <div ref={chartRef} id='kt_charts_widget_3_chart' style={{ height: '350px' }}></div>
                {/* end::Chart */}
            </div>
            {/* end::Body */}
        </div>
    )
}

export { LineChart }

function getChartOptions(height: number): ApexOptions {
    const labelColor = getCSSVariableValue('--bs-gray-500')
    const borderColor = getCSSVariableValue('--bs-gray-200')
    const baseColor = getCSSVariableValue('--bs-info')
    const lightColor = getCSSVariableValue('--bs-info-light')

    return {
        series: [{
            name: 'Net Profit',
            data: [34.5, 34.5, 35, 35, 35.5, 35.5, 35, 35, 35.5, 35.5, 35, 35, 34.5, 34.5, 35, 35, 35.4, 35.4, 35]
        }],
        chart: {
            fontFamily: 'inherit',
            type: 'area',
            height: 350,
            toolbar: {
                show: false,
            },
        },
        plotOptions: {},
        legend: {
            show: false,
        },
        dataLabels: {
            enabled: false,
        },
        fill: {
            type: "gradient",
            gradient: {
                shadeIntensity: 1,
                opacityFrom: .4,
                opacityTo: 0,
                stops: [0, 80, 100]
            }
        },
        stroke: {
            curve: 'smooth',
            show: true,
            width: 3,
            colors: [baseColor],
        },
        xaxis: {
            categories: ["", "Apr 02", "Apr 03", "Apr 04", "Apr 05", "Apr 06", "Apr 07", "Apr 08", "Apr 09", "Apr 10", "Apr 11", "Apr 12", "Apr 13", "Apr 14", "Apr 17", "Apr 18", "Apr 19", "Apr 21", ""],
            axisBorder: {
                show: false
            },
            axisTicks: {
                show: false
            },
            tickAmount: 6,
            labels: {
                rotate: 0,
                rotateAlways: true,
                style: {
                    colors: labelColor,
                    fontSize: "12px"
                }
            },
            crosshairs: {
                position: "front",
                stroke: {
                    color: baseColor,
                    width: 1,
                    dashArray: 3
                }
            },
            tooltip: {
                enabled: true,
                formatter: void 0,
                offsetY: 0,
                style: {
                    fontSize: "12px"
                }
            }
        },
        yaxis: {
            max: 36.3,
            min: 33,
            tickAmount: 6,
            labels: {
                style: {
                    colors: labelColor,
                    fontSize: "12px"
                },
            }
        },
        states: {
            normal: {
                filter: {
                    type: 'none',
                    value: 0,
                },
            },
            hover: {
                filter: {
                    type: 'none',
                    value: 0,
                },
            },
            active: {
                allowMultipleDataPointsSelection: false,
                filter: {
                    type: 'none',
                    value: 0,
                },
            },
        },
        tooltip: {
            style: {
                fontSize: '12px',
            },
            y: {
                formatter: function (val) {
                    return 'Rp.' + val + ' 000'
                },
            },
        },
        colors: [lightColor],
        grid: {
            borderColor: borderColor,
            strokeDashArray: 4,
            yaxis: {
                lines: {
                    show: true,
                },
            },
        },
        markers: {
            strokeColors: baseColor,
            strokeWidth: 3,
        },
    }
}
