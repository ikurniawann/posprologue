/* eslint-disable react-hooks/exhaustive-deps */
import { KTIcon, useDebounce } from '@/_metronic/helpers'
import { useEffect, useState } from 'react'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { RawMaterialStockListToolbar } from './RawMaterialStockListToolbar'

const RawMaterialStockListSearchComponent = () => {
  const {updateState} = useQueryRequest()
  const [searchTerm, setSearchTerm] = useState<string>('')
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 150)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        const parsedJsonObject = JSON.parse(localStorage!.getItem('raw_material_stock_filter')!)
        if (parsedJsonObject) {
          initialFilter.filter!.outlet_id = parsedJsonObject?.outlet_id!
        }
        updateState({
          filter: {...initialFilter.filter, name: searchTerm, set_name: Boolean(searchTerm)},
          page: 1,
          ...updateState,
        })
        localStorage.setItem(
          'raw_material_stock_filter',
          JSON.stringify({...initialFilter.filter, name: searchTerm, set_name: Boolean(searchTerm)})
        )
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  return (
    <div className='card-title'>
      {/* begin::Search */}
      <div className='d-flex align-items-center position-relative my-1 me-5'>
        <KTIcon iconName='magnifier' className='fs-1 position-absolute ms-6' />
        <input
          type='text'
          data-kt-user-table-filter='search'
          className='form-control form-control-solid w-250px ps-14'
          placeholder='Search'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {/* end::Search */}
      <RawMaterialStockListToolbar />
    </div>
  )
}

export { RawMaterialStockListSearchComponent }

