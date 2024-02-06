/* eslint-disable jsx-a11y/anchor-is-valid */
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {useDetailRequest} from '@/app/modules/kpi-home/core/DetailRequestProvider'
import {useRevenueStreamRequest} from '@/app/modules/kpi-home/core/RevenueStreamRequestProvider'
import {initialFilterReportKpiSummary} from '@/app/modules/kpi-home/core/_models'
import {initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {formatRupiah} from '@/app/utils'
import React, {useEffect, useState} from 'react'
import Select from 'react-select'
import {toAbsoluteUrl} from '../../../../_metronic/helpers'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {useSearchParams} from 'react-router-dom'
import moment from 'moment'

type Props = {
  jabatan?: string
  nama?: string
  targetPersen?: number
  foto?: string
  brand?: string
  outlet?: string
  target_sales?: number
  actual_sales?: number
}

const ProfileHeader: React.FC<Props> = ({
  jabatan,
  nama,
  targetPersen,
  foto,
  brand,
  outlet,
  target_sales,
  actual_sales,
}) => {
  const ProgressLine = {
    role: 'progressbar',
    'aria-valuenow': '50',
    'aria-valuemin': '0',
    'ria-valuemax': '100',
  }

  const optionsMonth = [
    {value: 1, label: 'Januari'},
    {value: 2, label: 'Februari'},
    {value: 3, label: 'Maret'},
    {value: 4, label: 'April'},
    {value: 5, label: 'Mei'},
    {value: 6, label: 'Juni'},
    {value: 7, label: 'Juli'},
    {value: 8, label: 'Agustus'},
    {value: 9, label: 'September'},
    {value: 10, label: 'Oktober'},
    {value: 11, label: 'November'},
    {value: 12, label: 'Desember'},
  ]

  const years = moment().diff('2019-01-01', 'years')
  const arrYears = Array.from({length: years})

  const optionsYear: any[] = arrYears.map((x, i) => ({
    label: 2019 + (arrYears.length - i),
    value: 2019 + (arrYears.length - i),
  }))
  const [searchParam] = useSearchParams()
  // console.log({searchParam})
  const [filterValue, setFilterValue] = useState(initialFilterReportKpiSummary)
  const {updateState} = useDetailRequest()
  const {updateState: updateRevenueState} = useRevenueStreamRequest()

  const handleChangeFilter = (field: string) => (e: any) => {
    if (field === 'year') {
      setFilterValue((prevState) => ({
        ...prevState,
        [`set_${field}`]: e.value !== '' ? true : false,
        [field]: e,
      }))
    } else {
      setFilterValue((prevState) => ({
        ...prevState,
        [`set_${field}`]: e.length > 0 ? true : false,
        [field]: e,
      }))
    }
  }

  const loadOutlet = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterOutlet
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getOutletDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsOutlet: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadOutlet(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const filterData = () => {
    updateState({
      ...filterValue,
      outlet_id: filterValue.outlet_id?.map((item) => item.value),
      month: filterValue.month?.map((item) => item.value.toString()),
      year: filterValue.year?.value,
    })

    updateRevenueState({
      ...filterValue,
      outlet_id: filterValue.outlet_id?.map((item) => item.value),
      month: filterValue.month?.map((item) => item.value.toString()),
      year: filterValue.year?.value,
    })
  }

  useEffect(() => {
    /**
     * local state filterValue, for set the select
     */
    let copyFilter = {...filterValue}
    /**
     * for updateState, reload the fetching service
     */
    let copyRevenueFilter = {...filterValue}
    /**
     * flag for checking whether url has query string or not
     */
    let hasValue = false

    const months = searchParam.get('month')
    if (months) {
      const arrMonth = months.split(',')
      const arrMonthName = searchParam.get('month_name')?.split(',') || []
      copyFilter = {
        ...copyFilter,
        month: arrMonth?.map((x, i) => ({
          label: arrMonthName[i],
          value: x,
        })),
      }
      copyRevenueFilter = {
        ...copyRevenueFilter,
        month: arrMonth?.map((x) => x?.toString()),
      }
      hasValue = true
    }

    const year = searchParam.get('year')
    if (year) {
      copyFilter = {
        ...copyFilter,
        year: {label: year, value: year},
      }
      copyRevenueFilter = {
        ...copyRevenueFilter,
        year,
      }
      hasValue = true
    }

    const outletIds = searchParam.get('outlet_id')
    if (outletIds) {
      const arrOutlet = outletIds.split(',')
      const arrOutletName = searchParam.get('outlet_name')?.split(',') || []
      copyFilter = {
        ...copyFilter,
        outlet_id: arrOutlet?.map((x, i) => ({
          label: arrOutletName[i],
          value: x,
        })),
      }
      copyRevenueFilter = {
        ...copyRevenueFilter,
        outlet_id: arrOutlet?.map((x) => x?.toString()),
      }
      hasValue = true
    }

    if (hasValue) {
      setFilterValue(copyFilter)
      updateState(copyRevenueFilter)
      updateRevenueState(copyRevenueFilter)
    }
  }, [searchParam])

  return (
    <div className='card mb-5 mb-xl-10'>
      <div className='card-body pt-9 pb-0'>
        <div className='d-flex flex-wrap flex-sm-nowrap'>
          <div className='me-7 mb-4'>
            <div className='symbol symbol-100px symbol-lg-160px symbol-fixed position-relative'>
              <img
                src={toAbsoluteUrl(foto as string)}
                alt='image'
                className='w-150px h-150px object-fit-cover'
              />
              <div className='position-absolute translate-middle bottom-0 start-100 mb-6 bg-success rounded-circle border border-4 border-body h-20px w-20px'></div>
            </div>
          </div>

          <div className='flex-grow-1'>
            <div className='d-flex justify-content-between align-items-start flex-wrap mb-2'>
              <div className='d-flex flex-column'>
                <div className='d-flex align-items-center mb-2'>
                  <a href='#' className='text-gray-900 text-hover-primary fs-2 fw-bold me-1'>
                    {nama}
                  </a>
                  <a href='#'>
                    <i className='ki-duotone ki-verify fs-1 text-primary me-2'>
                      <span className='path1'></span>
                      <span className='path2'></span>
                    </i>
                  </a>
                  <a href='#'>
                    <h2 className='mr-1 badge badge-success'>{jabatan}</h2>
                  </a>
                </div>
                <div className='d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2'>
                  <a
                    href='#'
                    className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'
                  >
                    <i className='ki-duotone ki-abstract-36 fs-4 me-1'>
                      <span className='path1'></span>
                      <span className='path2'></span>
                      <span className='path3'></span>
                    </i>
                    {brand}
                  </a>
                  <a
                    href='#'
                    className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'
                  >
                    <i className='ki-duotone ki-home-1 fs-4 me-1'>
                      <span className='path1'></span>
                      <span className='path2'></span>
                    </i>
                    {outlet}
                  </a>
                </div>
              </div>

              <div className='d-flex my-4'>
                <div className='me-2'>
                  <DropdownSelectAsyncPaginate
                    loadOptions={loadOptionsOutlet}
                    value={filterValue.outlet_id}
                    onChange={handleChangeFilter('outlet_id')}
                    placeholder='All Outlet'
                    isMulti
                  />
                </div>
                <div className='me-2'>
                  <Select
                    options={optionsMonth}
                    onChange={handleChangeFilter('month')}
                    placeholder='Month'
                    value={filterValue.month}
                    isMulti
                  />
                </div>
                <div className='me-2'>
                  <Select
                    onChange={handleChangeFilter('year')}
                    options={optionsYear}
                    value={filterValue.year}
                    placeholder='Year'
                  />
                </div>
                <button
                  type='button'
                  className='btn btn-sm btn-primary'
                  onClick={() => filterData()}
                >
                  SEARCH
                </button>
              </div>
            </div>

            <div className='d-flex flex-wrap flex-stack'>
              <div className='d-flex flex-column flex-grow-1 pe-8'>
                <div className='d-flex flex-wrap'>
                  <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                    <div className='d-flex align-items-center'>
                      <i className='ki-duotone ki-tag fs-3 text-primary me-2'>
                        <span className='path1'></span>
                        <span className='path2'></span>
                      </i>
                      <div
                        className='fs-2 fw-bold counted'
                        data-kt-countup='true'
                        data-kt-countup-value='80'
                        data-kt-initialized='1'
                      >
                        Rp. {formatRupiah(target_sales || 0)}
                      </div>
                    </div>

                    <div className='fw-semibold fs-6 text-gray-400'>Monthly Target</div>
                  </div>

                  <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                    <div className='d-flex align-items-center'>
                      {/* <i className="ki-duotone ki-arrow-down fs-3 text-danger me-2"><span className="path1"></span><span className="path2"></span></i> */}
                      <div
                        className='fs-2 fw-bold counted'
                        data-kt-countup='true'
                        data-kt-countup-value='4500'
                        data-kt-countup-prefix='Rp'
                        data-kt-initialized='1'
                      >
                        Rp. {formatRupiah(actual_sales || 0)}
                      </div>
                    </div>

                    <div className='fw-semibold fs-6 text-gray-400'>Pencapaian</div>
                  </div>

                  <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                    <div className='d-flex align-items-center'>
                      {/* <i className="ki-duotone ki-arrow-down fs-3 text-danger me-2"><span className="path1"></span><span className="path2"></span></i> */}
                      <div
                        className='fs-2 fw-bold counted'
                        data-kt-countup='true'
                        data-kt-countup-value='60'
                        data-kt-countup-prefix='%'
                        data-kt-initialized='1'
                      >
                        {targetPersen}
                      </div>
                    </div>

                    <div className='fw-semibold fs-6 text-gray-400'>Persentase</div>
                  </div>
                </div>
              </div>

              {/* <div className="d-flex align-items-center w-200px w-sm-300px flex-column mt-3">
                                <div className="d-flex justify-content-between w-100 mt-auto mb-2">
                                    <span className="fw-semibold fs-6 text-gray-400">Target Compleation</span>
                                    <span className="fw-bold fs-6">{targetPersen}%</span>
                                </div>

                                <div className="h-5px mx-3 w-100 bg-light mb-3">
                                    <div className='progress h-5px w-100'>
                                        <div
                                            className={`progress-bar ${targetPersen as number < 50 ? 'bg-danger' : 'bg-success'}`}
                                            role='progressbar'
                                            style={{ width: targetPersen+'%' }}
                                        ></div>
                                    </div>
                                </div>
                            </div> */}
            </div>
          </div>
        </div>

        <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold'>
          <li className='nav-item mt-2'>
            <a
              className='nav-link text-active-primary ms-0 me-10 py-5 active'
              href='/metronic8/demo1/../demo1/account/overview.html'
            >
              Overview{' '}
            </a>
          </li>

          {/* <li className="nav-item mt-2">
                        <a className="nav-link text-active-primary ms-0 me-10 py-5 " href="/apps/KPI/manager/detail">
                            Detail                    </a>
                    </li> */}
        </ul>
      </div>
    </div>
  )
}

export {ProfileHeader}
