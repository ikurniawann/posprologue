/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { KTIcon, useDebounce } from '../../../../../../_metronic/helpers'
import { useQueryRequest } from '../../core/QueryRequestProvider'

const ClosingShiftHistoryListSearchComponent = () => {
  const {updateState, state} = useQueryRequest()
  const [searchTerm, setSearchTerm] = useState<string>('')
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 0)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        // updateState({
        //   filter: {
        //     ...state.filter,
        //     param_transaction_number: searchTerm,
        //     set_transaction_number: Boolean(searchTerm),
        //   },
        //   ...updateState,
        // })
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  return (
    <div className='card-title'>
      <div className='d-flex align-items-center position-relative my-1'>
        {/* <KTIcon iconName='magnifier' className='fs-1 position-absolute ms-6' /> */}
        {/* <input
          type='text'
          data-kt-user-table-filter='search'
          className='form-control form-control-solid w-250px ps-14 me-5'
          placeholder='Search ID Transaction'
          value={state.filter?.param_transaction_number}
          onChange={(e) => setSearchTerm(e.target.value)}
        /> */}
      </div>
    </div>
  )
}

export { ClosingShiftHistoryListSearchComponent }

