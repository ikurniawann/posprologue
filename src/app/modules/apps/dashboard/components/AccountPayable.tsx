/* eslint-disable jsx-a11y/anchor-is-valid */
import {useEffect, useRef} from 'react'
import ApexCharts, {ApexOptions} from 'apexcharts'
import {useThemeMode} from '../../../../../_metronic/partials'
import {getCSS, getCSSVariableValue} from '../../../../../_metronic/assets/ts/_utils'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'

const AccountPayable = () => {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const {mode} = useThemeMode()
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
    <>
      {/*begin::Mixed Widget 18*/}
      <div className='card shadow-wit h-md-100'>
        {/*begin::Beader*/}
        <div className='card-header border-0 py-5'>
          <h3 className='card-title align-items-start flex-column'>
            <span className='card-label fw-bold fs-3 mb-1'>Account Payable</span>
          </h3>
        </div>
        {/*end::Header*/}
        {/*begin::Body*/}
        <div className='card-body p-0 d-flex flex-column'>
          {/*begin::Items*/}
          <div className='card-px pt-5 pb-10 flex-grow-1'>
            {/*begin::Item*/}
            <div className='d-flex align-items-sm-center mb-7'>
              {/*begin::Symbol*/}
              <div className='symbol symbol-50px me-5'>
                <span className='symbol-label'>
                <img
                    src={toAbsoluteUrl('/media/logos/logo-square.png')}
                    className='h-100 align-self-center'
                    alt=''
                  />
                </span>
              </div>
              {/*end::Symbol*/}
              {/*begin::Section*/}
              <div className='d-flex align-items-center flex-row-fluid flex-wrap'>
                <div className='flex-grow-1 me-2'>
                  <a href='#' className='text-gray-800 text-hover-primary fs-6 fw-bold'>
                    Supplier Towel
                  </a>
                </div>
                <span className='badge badge-light fw-bold my-2'>+Rp500.000</span>
              </div>
              {/*end::Section*/}
            </div>
            {/*end::Item*/}

            {/*begin::Item*/}
            <div className='d-flex align-items-sm-center mb-7'>
              {/*begin::Symbol*/}
              <div className='symbol symbol-50px me-5'>
                <span className='symbol-label'>
                <img
                    src={toAbsoluteUrl('/media/logos/logo-square.png')}
                    className='h-100 align-self-center'
                    alt=''
                  />
                </span>
              </div>
              {/*end::Symbol*/}
              {/*begin::Section*/}
              <div className='d-flex align-items-center flex-row-fluid flex-wrap'>
                <div className='flex-grow-1 me-2'>
                  <a href='#' className='text-gray-800 text-hover-primary fs-6 fw-bold'>
                    Supplier Oil
                  </a>
                </div>
                <span className='badge badge-light fw-bold my-2'>+Rp1.500.000</span>
              </div>
              {/*end::Section*/}
            </div>
            {/*end::Item*/}

            {/*begin::Item*/}
            <div className='d-flex align-items-sm-center mb-7'>
              {/*begin::Symbol*/}
              <div className='symbol symbol-50px me-5'>
                <span className='symbol-label'>
                <img
                    src={toAbsoluteUrl('/media/logos/logo-square.png')}
                    className='h-100 align-self-center'
                    alt=''
                  />
                </span>
              </div>
              {/*end::Symbol*/}
              {/*begin::Section*/}
              <div className='d-flex align-items-center flex-row-fluid flex-wrap'>
                <div className='flex-grow-1 me-2'>
                  <a href='#' className='text-gray-800 text-hover-primary fs-6 fw-bold'>
                    Supplier Skin Care
                  </a>
                </div>
                <span className='badge badge-light fw-bold my-2'>+Rp500.000</span>
              </div>
              {/*end::Section*/}
            </div>
            {/*end::Item*/}

            {/*begin::Item*/}
            <div className='d-flex align-items-sm-center mb-7'>
              {/*begin::Symbol*/}
              <div className='symbol symbol-50px me-5'>
                <span className='symbol-label'>
                  <img
                    src={toAbsoluteUrl('/media/logos/logo-square.png')}
                    className='h-100 align-self-center'
                    alt=''
                  />
                </span>
              </div>
              {/*end::Symbol*/}
              {/*begin::Section*/}
              <div className='d-flex align-items-center flex-row-fluid flex-wrap'>
                <div className='flex-grow-1 me-2'>
                  <a href='#' className='text-gray-800 text-hover-primary fs-6 fw-bold'>
                    Supplier Hot Stone
                  </a>
                </div>
                <span className='badge badge-light fw-bold my-2'>+Rp500.000</span>
              </div>
              {/*end::Section*/}
            </div>
            {/*end::Item*/}

            {/*begin::Item*/}
            <div className='d-flex align-items-sm-center mb-7'>
              {/*begin::Symbol*/}
              <div className='symbol symbol-50px me-5'>
                <span className='symbol-label'>
                <img
                    src={toAbsoluteUrl('/media/logos/logo-square.png')}
                    className='h-100 align-self-center'
                    alt=''
                  />
                </span>
              </div>
              {/*end::Symbol*/}
              {/*begin::Section*/}
              <div className='d-flex align-items-center flex-row-fluid flex-wrap'>
                <div className='flex-grow-1 me-2'>
                  <a href='#' className='text-gray-800 text-hover-primary fs-6 fw-bold'>
                    Supplier Cream Massage
                  </a>
                </div>
                <span className='badge badge-light fw-bold my-2'>+Rp500.000</span>
              </div>
              {/*end::Section*/}
            </div>
            {/*end::Item*/}
          </div>
          {/*end::Items*/}
          {/*begin::Chart*/}
          <div
            id='kt_charts_mixed_widget_18_chart'
            className='card-rounded-bottom w-100'
            ref={chartRef}
            style={{height: 150}}
          />
          {/*end::Chart*/}
        </div>
        {/*end::Body*/}
      </div>
      {/*end::Mixed Widget 18*/}
    </>
  )
}

export {AccountPayable}

function getChartOptions(height: number): ApexOptions {
  const labelColor = getCSSVariableValue('--bs-gray-800')
  const strokeColor = getCSSVariableValue('--bs-info')
  const fillColor = getCSSVariableValue('--bs-info-light')

  return {
    series: [
      {
        name: 'Payable',
        data: [30, 25, 45, 30, 55, 55],
      },
    ],
    chart: {
      fontFamily: 'inherit',
      type: 'area',
      height: height,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      sparkline: {
        enabled: true,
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
      type: 'solid',
      opacity: 1,
    },
    stroke: {
      curve: 'smooth',
      show: true,
      width: 3,
      colors: [strokeColor],
    },
    xaxis: {
      categories: ['1', '3', '4', '5', '9', '12'],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: false,
        style: {
          colors: labelColor,
          fontSize: '12px',
        },
      },
      crosshairs: {
        show: false,
        position: 'front',
        stroke: {
          color: strokeColor,
          width: 1,
          dashArray: 3,
        },
      },
      tooltip: {
        enabled: false,
        formatter: undefined,
        offsetY: 0,
        style: {
          fontSize: '12px',
        },
      },
    },
    yaxis: {
      min: 0,
      max: 60,
      labels: {
        show: false,
        style: {
          colors: labelColor,
          fontSize: '12px',
        },
      },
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
      enabled: false,
      enabledOnSeries: undefined,
      style: {
        fontSize: '12px',
      },
      y: {
        formatter: function (val) {
          return 'Rp' + val + ' thousands'
        },
      },
    },
    colors: [fillColor],
    markers: {
      colors: [fillColor],
      // strokeColor: [strokeColor],
      strokeWidth: 3,
    },
  }
}
