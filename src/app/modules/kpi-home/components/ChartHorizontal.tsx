/* eslint-disable jsx-a11y/anchor-is-valid */
import React, {useEffect, useRef} from 'react'
import ApexCharts, {ApexOptions} from 'apexcharts'
import { getCSS, getCSSVariableValue } from '../../../../_metronic/assets/ts/_utils'
import { useThemeMode } from '../../../../_metronic/partials'
import { KpiRevenueStream } from '@/app/modules/kpi-home/core/_models'

type Props = {
  className: string
  category: string
  data?: KpiRevenueStream[]
  isCurrency?: boolean
}

function numberWithCommas(x) {
  return x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, '.')
}

const ChartHorizontal: React.FC<Props> = ({className, category, data, isCurrency = true}) => {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const {mode} = useThemeMode()
  const refreshChart = () => {
    if (!chartRef.current) {
      return
    }

    const height = parseInt(getCSS(chartRef.current, 'height'))

    const chart = new ApexCharts(chartRef.current, getChartOptions(height, data, isCurrency, category))
    if (chart) {
      chart.render()
    }

    return chart
  }

  useEffect(() => {
    const chart = refreshChart()

    return () => {
      if (chart) {
        chart.destroy()
      }
    }
  }, [chartRef, mode, data])

  return (
    <div className={`card ${className}`}>
      {/* begin::Header */}
      <div className='card-header border-0 pt-5'>
        <h3 className='card-title align-items-start flex-column'>
          <span className='card-label fw-bold fs-3 mb-1'>Revenue Stream By {category}</span>

          <span className='text-muted fw-semibold fs-7'>Sales breakdown by {category}</span>
        </h3>

        {/* begin::Toolbar */}
        {/* <div className='card-toolbar' data-kt-buttons='true'>
          <a
            className='btn btn-sm btn-color-muted btn-active btn-active-primary active px-4 me-1'
            id='kt_charts_widget_6_sales_btn'
          >
            Sales
          </a>

          <a
            className='btn btn-sm btn-color-muted btn-active btn-active-primary px-4 me-1'
            id='kt_charts_widget_6_expenses_btn'
          >
            Expenses
          </a>
        </div> */}
        {/* end::Toolbar */}
      </div>
      {/* end::Header */}

      {/* begin::Body */}
      <div className='card-body'>
        {/* begin::Chart */}
        <div ref={chartRef} id='kt_charts_widget_6_chart' style={{height: '350px'}}></div>
        {/* end::Chart */}
      </div>
      {/* end::Body */}
    </div>
  )
}

export {ChartHorizontal}

function getChartOptions(height: number, data?: KpiRevenueStream[], isCurrency?: boolean, category?: string): ApexOptions {
  const labelColor = getCSSVariableValue('--bs-gray-500')
  const borderColor = getCSSVariableValue('--bs-gray-200')
  const darkColor = getCSSVariableValue('--bs-black-500')
  const borderDash = getCSSVariableValue('--bs-border-dashed-color')

  const baseColor = getCSSVariableValue('--bs-primary')
  const baseLightColor = getCSSVariableValue('--bs-primary-light')
  const secondaryColor = getCSSVariableValue('--bs-info')

  let listName
  switch (category) {
    case "Outlet":
      listName = data?.map((item) => item.outlet_name) as string[]
      break;
    case "City":
      listName = data?.map((item) => item.city_name) as string[]
      break;
    case "Area":
      listName = data?.map((item) => item.outlet_name) as string[]
      break;
    default:
      listName = data?.map((item) => item.outlet_name) as string[]
      break;
  }

  return {
    series: [{
        name: "Sales",
        data: data?.map((item) => item.total_transaction_value) as number[]
    }],
    chart: {
      fontFamily: 'inherit',
      type: 'bar',
      stacked: true,
      height: 350,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
        bar: {
            borderRadius: 8,
            horizontal: true,
            distributed: true,
            barHeight: "50",
            dataLabels: {
                position: "bottom"
            }
        }
    },
    legend: {
      show: false,
    },
    dataLabels: {
        enabled: !0,
        textAnchor: "start",
        offsetX: 0,
            style: {
            fontSize: "14px",
            fontWeight: "600",
        },
        formatter: function(e) {
          return isCurrency ? 'Rp. ' + numberWithCommas(e) : '' + numberWithCommas(e)
        },
    },
    stroke: {
      curve: 'smooth',
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    xaxis: {
        categories: listName,
        labels: {
            formatter: function(e) {
              return isCurrency ? 'Rp. ' + numberWithCommas(e) : '' + numberWithCommas(e)
            },
            style: {
                colors: darkColor,
                fontSize: "14px",
                fontWeight: "600",
            }
        },
        axisBorder: {
            show: false
        }
    },
    yaxis: {
        labels: {
            style: {
                colors: darkColor,
                fontSize: "14px",
                fontWeight: "600"
            },
            offsetY: 2,
            align: "left"
        }
    },
    fill: {
      opacity: 1,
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
          return isCurrency ? 'Rp. ' + numberWithCommas(val) : '' + numberWithCommas(val)
        },
      },
    },
    colors: ["#3E97FF", "#F1416C", "#50CD89", "#FFC700", "#7239EA"],
    grid: {
        borderColor: borderDash,
        xaxis: {
            lines: {
                show: true
            }
        },
        yaxis: {
            lines: {
                show: false
            }
        },
        strokeDashArray: 4
    },
  }
}
