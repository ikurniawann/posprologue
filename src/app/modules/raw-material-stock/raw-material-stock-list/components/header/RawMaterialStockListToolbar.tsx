import {Link} from 'react-router-dom'
import {KTIcon} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {FilterOutlet, initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {useEffect, useState} from 'react'
import Select, {components} from 'react-select'
import clsx from 'clsx'
import { useAuth } from '@/app/modules/auth'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { initialFilterMappingOutletPic } from '@/app/modules/assistance-therapist/core/_models'
import { getMappingOutletPic } from '@/app/modules/mapping-outlet-pic/core/_requests'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

const RawMaterialStockListToolbar = () => {

  const {updateState} = useQueryRequest()
  const {currentUser} = useAuth()
  
  const [outlets, setOutlets] = useState<Array<any>>([])
  const [filterValue, setFilterValue] = useState(initialFilter.filter)

  const loadOutlets = async () => {
    try {
      // const res = await getOutlets(initialFilterOutlet)
      const requestBody = {
        ...initialFilterMappingOutletPic,
        filter: {
          ...initialFilterMappingOutletPic.filter,
          set_employee_guid: true,
          employee_guid: currentUser?.detail_data?.guid
            ? currentUser?.detail_data?.guid
            : '',
        },
      }

      const res = await getMappingOutletPic(requestBody)

      const values = res?.response?.data ? res?.response?.data[0].outlet_data : []
      // Transform data to options format expected by react-select
      const options = values?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))
      if (res.response?.code === RESP.SUCCESS) {
        setOutlets(options!)
        if(!initOutletSelected()){
          // setFilterValue({ 
          //   ...filterValue, 
          //   outlet_id: res?.response?.data![0]?.guid ?? '', 
          //   outlet_name: res?.response?.data![0]?.name ?? '' 
          // })
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  const fetchOutlets = async (search: string, page: number) => {
    try {
      // const requestBody = {
      //   filter: {
      //     ...initialFilterOutlet.filter,
      //     name: search,
      //     set_name: search?.length > 0,
      //   },
      //   page: page,
      //   limit: 10,
      //   sort: 'ASC',
      //   order: 'name',
      // } as BaseRequest<FilterOutlet>

      const requestBody = {
        ...initialFilterMappingOutletPic,
        filter: {
          ...initialFilterMappingOutletPic.filter,
          set_employee_guid: true,
          employee_guid: currentUser?.detail_data?.guid
            ? currentUser?.detail_data?.guid
            : '',
        },
      }

      const res = await getMappingOutletPic(requestBody)

      const values = res?.response?.data ? res?.response?.data[0].outlet_data : []
      // Transform data to options format expected by react-select
      const options = values?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

    
      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false
      }
    }
  }

  const loadOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await fetchOutlets(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  const initOutletSelected = () => {

    const outlet = currentUser?.detail_data?.outlet!
    if(outlet?.outlet_id){
      setFilterValue({ ...filterValue, outlet_id: outlet.outlet_id, outlet_name: outlet.outlet_name })
    }

    return Boolean(outlet?.outlet_id)

  }

  useEffect(() => {
    loadOutlets()
    initOutletSelected()
  }, [])

  useEffect(() => {
    const parsedJsonObject = JSON.parse(localStorage!.getItem('raw_material_stock_filter')!)
    var newValue = {...initialFilter.filter, outlet_id: filterValue?.outlet_id, outlet_name: filterValue?.outlet_name};
    if(parsedJsonObject){
      newValue = {...parsedJsonObject, outlet_id: filterValue?.outlet_id, outlet_name: filterValue?.outlet_name};
    }
    
    updateState({filter: newValue, ...updateState})
    localStorage.setItem('raw_material_stock_filter', JSON.stringify(newValue))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterValue?.outlet_id])

  return (
    <div className='d-flex' data-kt-user-table-toolbar='base'>
      {/* <Select
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
          }),
        }}
        components={{
          IndicatorSeparator: null,
          DropdownIndicator: null,
          Control: (props) => (
            <components.Control
              {...props}
              className={clsx(props.className, 'form-select form-select-solid py-1 px-1 border-0')}
            />
          ),
          Placeholder: (props) => (
            <components.Placeholder {...props} className={clsx(props.className)} />
          ),
          SelectContainer: (props) => (
            <components.SelectContainer {...props} className={clsx(props.className, 'border-0')} />
          ),
          Input: (props) => <components.Input {...props} />,
        }}
        options={outlets}
        className='min-w-300px'
        placeholder='Select Outlet'
        value={filterValue?.outlet_id ? { label: filterValue?.outlet_name, value: filterValue?.outlet_id } : null}
        onChange={(e: any) => setFilterValue({ ...filterValue, outlet_id: e.value, outlet_name: e.label })}
      /> */}
      <DropdownSelect
        className='min-w-250px me-5'
        key={'outlet'} 
        options={outlets}
        value={{ label: filterValue?.outlet_name, value: filterValue?.outlet_id }}
        onChange={(e: any) => setFilterValue({ ...filterValue, outlet_id: e.value, outlet_name: e.label })}
        placeholder='Select Outlets'
        // isDisabled={Boolean(
        //   currentUser?.detail_data?.outlet?.outlet_id &&
        //     currentUser?.detail_data?.outlet?.outlet_name
        // )}
        type='filled'
      />
    </div>
  )
}

export {RawMaterialStockListToolbar}
