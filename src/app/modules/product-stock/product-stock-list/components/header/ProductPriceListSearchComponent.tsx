/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'
import {KTIcon, useDebounce} from '@/_metronic/helpers'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilter} from '../../../core/_models'
import {ProductPriceListOutlet} from './ProductPriceListOutlet'
import {useProductStock} from '../../../core/StockProvider'
import {FilterDropdownOutlet} from './FilterDropdownOutlet'
import { useAuth } from '@/app/modules/auth'

const ProductPriceListSearchComponent = () => {
  const {updateState, keyword, setKeyword} = useQueryRequest()
  const {selectedOutlet, setSelectedOutlet} = useProductStock()
  const {currentUser} = useAuth()
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(keyword, 150)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && keyword !== undefined) {
        updateState({filter: {...initialFilter.filter, name: keyword},
          page: 1, ...updateState})
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  const initOutletSelected = () => {

    const outlet = currentUser?.detail_data?.outlet!
    if(outlet?.outlet_id){
      setSelectedOutlet({ value: outlet.outlet_id, label: outlet.outlet_name })
    }

    return Boolean(outlet?.outlet_id)

  }

  useEffect(() => {
    initOutletSelected()
  }, [])

  return (
    <div className='card-title'>
      <div className='card-title min-w-125px'>
        <FilterDropdownOutlet
          currentValue={selectedOutlet}
          onValueChange={(newValue) => {
            setSelectedOutlet(newValue)
            updateState({
              filter: {
                ...initialFilter.filter,
                outlet_id: newValue?.value,
                set_outlet_id: Boolean(newValue?.value),
              },
            })
          }}
        />
      </div>
      {/* begin::Search */}
      <div className='d-flex align-items-center position-relative my-1'>
        <KTIcon iconName='magnifier' className='fs-1 position-absolute ms-6' />
        <input
          type='text'
          data-kt-user-table-filter='search'
          className='form-control form-control-solid w-250px ps-14'
          placeholder='Search product'
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      {/* end::Search */}
    </div>
  )
}

export {ProductPriceListSearchComponent}
