/* eslint-disable react-hooks/exhaustive-deps */
import {KTIcon, useDebounce} from '@/_metronic/helpers'
import {useAuth} from '@/app/modules/auth'
import {useEffect, useState} from 'react'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilter} from '../../../core/_models'
import {FilterDropdownOutlet} from './FilterDropdownOutlet'
// import {useQueryRequest} from '../../../core/QueryRequestProvider'
// import {initialFilter} from '../../../core/_models'

const TransferListSearchComponent = () => {
  const {updateState, state} = useQueryRequest()
  const [searchTerm, setSearchTerm] = useState<string>('')
  const {currentUser} = useAuth()
  const [selectedOutletDestination, setSelectedOutletDestination] = useState<any>(null)
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 0)
  const debouncedDropdownTerm = useDebounce(selectedOutletDestination, 150)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        updateState({
          filter: {
            ...initialFilter.filter,
            transfer_number: searchTerm,
            set_transfer_number: Boolean(searchTerm),
          },
          page: 1,
          ...updateState,
        })
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  useEffect(
    () => {
      if (debouncedDropdownTerm !== undefined) {
        updateState({
          filter: {
            ...state.filter,
            outlet_destination_guid: selectedOutletDestination
              ? selectedOutletDestination.value
              : '',
            set_outlet_destination_guid: Boolean(selectedOutletDestination),
          },
          ...updateState,
        })
      }
    },
    [debouncedDropdownTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  useEffect(() => {
    if (
      currentUser?.detail_data?.outlet?.outlet_id &&
      currentUser?.detail_data?.outlet?.outlet_name
    ) {
      const selected = {
        label: currentUser?.detail_data?.outlet?.outlet_name,
        value: currentUser?.detail_data?.outlet?.outlet_id,
      }
      setSelectedOutletDestination(selected)
    }
  }, [])

  return (
    <div className='card-title'>
      <div className='d-flex align-items-center position-relative my-1'>
        <KTIcon iconName='magnifier' className='fs-1 position-absolute ms-6' />
        <input
          type='text'
          data-kt-user-table-filter='search'
          className='form-control form-control-solid w-250px ps-14 me-5'
          placeholder='Search Transfer Number'
          value={state.filter?.transfer_number}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {/* <FilterDropdownOutlet
          placeholder='Select Outlet Destination'
          currentValue={selectedOutletDestination || null}
          onValueChange={(newValue) => {
            setSelectedOutletDestination(newValue)
          }}
          isDisabled={Boolean(
            currentUser?.detail_data?.outlet?.outlet_id &&
              currentUser?.detail_data?.outlet?.outlet_name
          )}
        /> */}
      </div>
    </div>
  )
}

export {TransferListSearchComponent}
