/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { useDebounce } from '../../../../../../../_metronic/helpers'
import { useQueryRequest } from '../../../../core/ContractQueryRequestProvider'
import { initialFilterOutletContract } from '../../../../core/_models'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'

const ContractListSearchComponent = () => {
  const {updateState} = useQueryRequest()
  const [selectedOutlet, setSelectedOutlet] = useState<any>([])
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(selectedOutlet, 200)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && selectedOutlet !== null) {
        updateState({
          filter: {
            ...initialFilterOutletContract.filter,
            outlet_guid: selectedOutlet.value,
            set_outlet_guid: Boolean(selectedOutlet.value),
          },
          page: 1,
          ...updateState,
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
        <FilterDropdownOutlet
          currentValue={selectedOutlet || null}
          onValueChange={(newValue) => {
            if (newValue) setSelectedOutlet(newValue)
            else setSelectedOutlet([])
          }}
        />
      </div>
      {/* end::Search */}
    </div>
  )
}

export { ContractListSearchComponent }

