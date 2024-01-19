import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { useAuth } from '@/app/modules/auth'
import { initialFilterUnit } from '@/app/modules/raw-material/core/_models'
import { getRawMaterials } from '@/app/modules/raw-material/core/_requests'
import { initialFilterRawMaterialPriceHasMapping } from '@/app/modules/store-request/core/_models'
import { getRawMaterialPriceHasMapping } from '@/app/modules/store-request/core/_requests'
import { useEffect, useState } from 'react'
import { useQueryRequest } from '../../../core/QueryRequestProvider'

const optionsMonth = [
  {value: '1', label: 'January'},
  {value: '2', label: 'February'},
  {value: '3', label: 'March'},
  {value: '4', label: 'April'},
  {value: '5', label: 'May'},
  {value: '6', label: 'June'},
  {value: '7', label: 'July'},
  {value: '8', label: 'August'},
  {value: '9', label: 'September'},
  {value: '10', label: 'October'},
  {value: '11', label: 'November'},
  {value: '12', label: 'December'},
]

const StockCardListToolbar = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState<any>()
  const [selectedMonth, setSelectedMonth] = useState<any>([])
  const [optionsYear, setOptionsYear] = useState<any>(null)
  const [selectedYear, setSelectedYear] = useState<any>(null)
  const {currentUser} = useAuth()

  const filterData = () => {
    filterValue!.view_type = 'Stock Card'
    filterValue!.set_outlet_id = Boolean(currentUser?.detail_data?.outlet?.outlet_id)
    filterValue!.outlet_id = currentUser?.detail_data?.outlet?.outlet_id
    filterValue!.set_outlet_id = Boolean(currentUser?.detail_data?.outlet?.outlet_id)
    if (filterValue!.set_month) {
      filterValue!.month = parseInt(filterValue!.month)
    }
    if (filterValue!.set_year) {
      filterValue!.year = parseInt(filterValue!.year)
    }

    updateState(filterValue)
  }

  const loadRawMaterialPrice = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterRawMaterialPriceHasMapping
      requestBody!.filter!.has_price = true
      requestBody!.filter!.set_has_price = true
      requestBody!.filter!.outlet_id =
        currentUser?.detail_data?.outlet?.outlet_id ?? 'a4f238b7-ecc7-4947-86f9-98865a36ae86'
      // requestBody!.filter!.set_name = inputValue !== ''
      // requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getRawMaterialPriceHasMapping(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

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

  const loadOptionsRawMaterialPrice: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadRawMaterialPrice(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const loadRawMaterial = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterUnit
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getRawMaterials(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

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

  const loadOptionsRawMaterial: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadRawMaterial(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  useEffect(() => {
    const currentYear = new Date().getFullYear()
    const years = Array.from({length: 5}, (_, index) => currentYear - 4 + index)
    setOptionsYear(years?.map((x) => ({label: x, value: x})))
  }, [])

  useEffect(() => {
    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth()
    let newYear: any
    let newMonth: any
    if (optionsYear) {
      newYear = optionsYear.find((item) => item.value === currentYear)
      if (newYear) {
        setFilterValue({...filterValue, year: newYear.value, set_year: Boolean(newYear)})
        setSelectedYear(newYear)
      }
    }
    if (optionsMonth) {
      newMonth = optionsMonth.find((item) => item.value === (currentMonth + 1).toString())
      if (newMonth) {
        setFilterValue({...filterValue, month: newMonth.value, set_month: Boolean(newMonth)})
        setSelectedMonth(newMonth)
      }
    }

    updateState({
      set_year: Boolean(newYear),
      year: newYear && newYear.value,
      set_month: Boolean(newMonth),
      month: newMonth && parseInt(newMonth.value),
      set_outlet_id: Boolean(currentUser?.detail_data?.outlet?.outlet_id),
      outlet_id: currentUser?.detail_data?.outlet?.outlet_id,
    })
  }, [optionsYear, optionsMonth])

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <div className='min-w-200px me-5'>
        <DropdownSelect
          options={optionsMonth}
          isClearable
          value={selectedMonth}
          onChange={(e: any) => {
            setSelectedMonth(e)
            setFilterValue({...filterValue, month: e?.value, set_month: Boolean(e?.value)})
          }}
          placeholder='All Month'
        />
      </div>
      <div className='min-w-200px me-5'>
        <DropdownSelect
          options={optionsYear}
          placeholder='Select Year'
          value={selectedYear}
          onChange={(e: any) => {
            setSelectedYear(e)
            setFilterValue({...filterValue, year: e?.value, set_year: Boolean(e?.value)})
          }}
          isClearable
        />
      </div>
      <div className='min-w-200px me-5'>
        <DropdownSelectAsyncPaginate
          loadOptions={
            currentUser?.detail_data?.outlet?.outlet_id
              ? loadOptionsRawMaterialPrice
              : loadOptionsRawMaterial
          }
          placeholder='Select Raw Material'
          isClearable
          value={
            filterValue?.raw_material_id
              ? {label: filterValue?.raw_material_name, value: filterValue?.raw_material_id}
              : null
          }
          onChange={(e: any) =>
            setFilterValue({
              ...filterValue,
              raw_material_name: e?.label,
              raw_material_id: e?.value,
              set_raw_material_id: Boolean(e?.value),
            })
          }
        />
      </div>
      <button className='btn btn-primary btn-sm me-5' type='button' onClick={filterData}>
        Search
      </button>
    </div>
  )
}

export { StockCardListToolbar }

