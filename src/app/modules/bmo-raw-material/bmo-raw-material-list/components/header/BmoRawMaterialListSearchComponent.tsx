/* eslint-disable react-hooks/exhaustive-deps */
import {KTIcon, useDebounce} from '@/_metronic/helpers'
import {useEffect, useState} from 'react'
// import { useQueryRequest } from '../../../core/QueryRequestProvider'
import {initialFilter} from '../../../core/_models'
import {useRawMaterialBomRequest} from '../../../core/_store'

const BmoRawMaterialListSearchComponent = () => {
  const {state, updateState} = useRawMaterialBomRequest()
  const [searchTerm, setSearchTerm] = useState<string>('')
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 500)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        updateState({
          ...state,
          filter: {
            ...state.filter,
            raw_material_name: searchTerm,
            set_raw_material_name: Boolean(searchTerm),
          },
          page: 1,
          // ...updateState,
        })
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  return (
    <div className='card-title'>
      {/* begin::Search */}
      <div className='d-flex align-items-center position-relative my-1'>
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
    </div>
  )
}

export {BmoRawMaterialListSearchComponent}
