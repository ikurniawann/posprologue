import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {useAuth} from '@/app/modules/auth'
import {initialFilterUnit} from '@/app/modules/raw-material/core/_models'
import {getRawMaterials} from '@/app/modules/raw-material/core/_requests'
import {initialFilterRawMaterialPriceHasMapping} from '@/app/modules/store-request/core/_models'
import {getRawMaterialPriceHasMapping} from '@/app/modules/store-request/core/_requests'
import {useEffect, useState} from 'react'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {API_MESSAGE, RESP} from '@/_metronic/helpers/network/network-consts'
import {getMappingOutletPic} from '@/app/modules/mapping-outlet-pic/core/_requests'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
// import {initialFilterMappingOutletPic} from '@/app/modules/assistance-therapist/core/_models'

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

const initialFilterOutlet = {
  filter: {
    set_name: false,
    name: '',
    set_phone_number: false,
    phone_number: '',
    set_email: false,
    email: '',
    set_brand_id: false,
    brand_id: '',
    set_group_id: false,
    group_id: '',
    set_region_id: false,
    region_id: '',
    set_city_id: false,
    city_id: '',
    set_outlet_code: false,
    outlet_code: '',
  },
  limit: 1000,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}

const StockCardListToolbar = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState<any>()
  const [selectedMonth, setSelectedMonth] = useState<any>([])
  const [optionsYear, setOptionsYear] = useState<any>(null)
  const [selectedYear, setSelectedYear] = useState<any>(null)
  const [outlets, setOutlets] = useState<Array<any>>([])
  const [rawMaterials, setRawMaterials] = useState<Array<any>>()
  const {currentUser} = useAuth()

  const filterData = () => {
    filterValue!.view_type = 'Stock Card'
    filterValue!.set_outlet_id = Boolean(filterValue?.outlet_id)
    filterValue!.outlet_id = filterValue?.outlet_id
    if (filterValue!.set_month) {
      filterValue!.month = parseInt(filterValue!.month)
    }
    if (filterValue!.set_year) {
      filterValue!.year = parseInt(filterValue!.year)
    }

    updateState(filterValue)
  }

  const loadOutlets = async () => {
    try {
      // const res = await getOutlets(initialFilterOutlet)
      const requestBody = {
        ...initialFilterOutlet,
        filter: {
          ...initialFilterOutlet.filter,
          // set_employee_guid: true,
          // employee_guid: currentUser?.detail_data?.guid ? currentUser?.detail_data?.guid : '',
        },
      }

      const res = await getOutlets(requestBody as any)
      if (res.response?.code === RESP.SUCCESS) {
        const values = res?.response?.data ? res?.response?.data : []
        // Transform data to options format expected by react-select
        const options = values?.map((item) => ({
          value: item.guid,
          label: item.name,
        }))
        setOutlets(options || [])
        // if (!initOutletSelected()) {
        //   // setFilterValue({
        //   //   ...filterValue,
        //   //   outlet_id: res?.response?.data![0]?.guid ?? '',
        //   //   outlet_name: res?.response?.data![0]?.name ?? ''
        //   // })
        // }
      }
    } catch (error) {
      console.error(error)
    }
  }

  const initOutletSelected = () => {
    const outlet = currentUser?.detail_data?.outlet!
    if (outlet?.outlet_id) {
      setFilterValue({...filterValue, outlet_id: outlet.outlet_id, outlet_name: outlet.outlet_name})
    }

    return Boolean(outlet?.outlet_id)
  }

  const loadRawMaterialPrice = async () => {
    try {
      const requestBody: typeof initialFilterRawMaterialPriceHasMapping = {
        ...initialFilterRawMaterialPriceHasMapping,
        filter: {
          ...initialFilterRawMaterialPriceHasMapping.filter,
          has_price: true,
          set_has_price: true,
          outlet_id:
            currentUser?.detail_data?.outlet?.guid || 'a4f238b7-ecc7-4947-86f9-98865a36ae86',
        },
        limit: 10,
        is_all_data: true,
        page: 1,
      }

      const data = await getRawMaterialPriceHasMapping(requestBody)

      if (data?.response?.code === RESP.SUCCESS) {
        // if (data?.response?.data?.length) {
        //   updateState({
        //     set_raw_material_id: true,
        //     raw_material_id: data?.response?.data?.[0]?.guid,
        //   })
        //   setFilterValue({
        //     ...filterValue,
        //     raw_material_id: data?.response?.data?.[0]?.guid,
        //     raw_material_name: data?.response?.data?.[0]?.name,
        //   })
        // }
        setRawMaterials(data?.response?.data || [])
      }

      // Transform data to options format expected by react-select
      // const options: any[] =
      //   data.response?.data?.map((item) => ({
      //     value: item.guid,
      //     label: item.name,
      //   })) || []

      // return {
      //   options,
      //   hasMore: page < (data?.response?.total_page || 1),
      //   additional: {
      //     page: page + 1,
      //   },
      // }
    } catch (error) {
      console.error(error)
      // return {
      //   options: [],
      //   hasMore: false,
      // }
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
    loadOutlets()
    const currentYear = new Date().getFullYear()
    const years = Array.from({length: 5}, (_, index) => currentYear - 4 + index)
    setOptionsYear(years?.map((x) => ({label: x, value: x})))
  }, [])

  useEffect(() => {
    let filter = {...filterValue}

    // init first outlet
    const outlet = currentUser?.detail_data?.outlet!
    if (outlet?.guid) {
      filter = {...filter, outlet_id: outlet.guid, outlet_name: outlet.name}
    }

    // init year month
    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth()
    let newYear: any
    let newMonth: any
    if (optionsYear) {
      newYear = optionsYear.find((item) => item.value === currentYear)
      if (newYear) {
        filter = {...filter, year: newYear.value, set_year: Boolean(newYear)}
        setSelectedYear(newYear)
      }
    }
    if (optionsMonth) {
      newMonth = optionsMonth.find((item) => item.value === (currentMonth + 1).toString())
      if (newMonth) {
        filter = {...filter, month: newMonth.value, set_month: Boolean(newMonth)}
        setSelectedMonth(newMonth)
      }
    }

    if (rawMaterials?.length) {
      const first = rawMaterials?.[0]

      filter = {...filter, raw_material_id: first?.guid, raw_material_name: first?.name}
    }

    setFilterValue(filter)

    updateState({
      set_year: Boolean(newYear),
      year: newYear && newYear.value,
      set_month: Boolean(newMonth),
      month: newMonth && parseInt(newMonth.value),
      set_outlet_id: Boolean(filter?.outlet_id),
      outlet_id: filter?.outlet_id,
      set_raw_material_id: Boolean(filter?.raw_material_id),
      raw_material_id: filter?.raw_material_id,
    })
  }, [optionsYear, optionsMonth, currentUser, rawMaterials])

  useEffect(() => {
    loadRawMaterialPrice()
  }, [])

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <DropdownSelect
        className='min-w-250px me-5'
        key={'outlet'}
        options={outlets}
        value={{label: filterValue?.outlet_name, value: filterValue?.outlet_id}}
        onChange={(e: any) =>
          setFilterValue({...filterValue, outlet_id: e.value, outlet_name: e.label})
        }
        placeholder='Select Outlets'
        // isDisabled={Boolean(
        //   currentUser?.detail_data?.outlet?.outlet_id &&
        //     currentUser?.detail_data?.outlet?.outlet_name
        // )}
        // type='filled'
      />
      <div className='min-w-200px me-5'>
        <DropdownSelect
          options={optionsMonth}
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
        />
      </div>
      <div className='min-w-200px me-5'>
        <DropdownSelect
          className='min-w-250px me-5'
          key={'raw-material'}
          options={rawMaterials?.map((x) => ({value: x.guid, label: x.name}))}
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
          placeholder='Select Raw Material'
        />
        {/* <DropdownSelectAsyncPaginate
          loadOptions={
            currentUser?.detail_data?.outlet?.guid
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
        /> */}
      </div>
      <button className='btn btn-primary btn-sm me-5' type='button' onClick={filterData}>
        Search
      </button>
    </div>
  )
}

export {StockCardListToolbar}
