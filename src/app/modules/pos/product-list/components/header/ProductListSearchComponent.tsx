/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { KTIcon, useDebounce } from '../../../../../../_metronic/helpers'
import { useQueryRequest } from '../../core/QueryRequestProvider'
import { initialFilter } from '../../core/_models'
import { usePaymentContext } from '../../../core/PaymentProvider'

const ProductListSearchComponent = () => {
  const { updateState } = useQueryRequest()
  const { outletSelected } = usePaymentContext()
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
        updateState({
          filter: {
            ...initialFilter.filter,
            name: searchTerm,
            set_name: Boolean(searchTerm),
            outlet_id: outletSelected?.guid,
            set_outlet_id: Boolean(outletSelected?.guid)
          },
          // filter: { ...initialFilter.filter, fullname: searchTerm, set_fullname: Boolean(searchTerm), nickname: searchTerm, set_nickname: Boolean(searchTerm), email: searchTerm, set_email: Boolean(searchTerm), phone_number: searchTerm, set_phone_number: Boolean(searchTerm) },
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
        <KTIcon iconName='magnifier' className='fs-1 position-absolute ms-6' />
        <input
          type='text'
          data-kt-user-table-filter='search'
          className='form-control form-control-solid w-350px ps-14'
          placeholder='Search Product'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {/* end::Search */}
    </div>
  )
}

export { ProductListSearchComponent }
