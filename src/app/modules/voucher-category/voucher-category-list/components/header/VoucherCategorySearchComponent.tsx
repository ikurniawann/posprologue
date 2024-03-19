/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { KTIcon, useDebounce } from '../../../../../../_metronic/helpers'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilterVoucherCategory } from '../../../core/_models'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { OptionType } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'

const optionsMembershipStatus = [
  { value: true, label: 'Published' },
  { value: false, label: 'Draft' },
]

const VoucherCategorySearchComponent = () => {
  const { updateState } = useQueryRequest()
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [selectedStatus, setSelectedStatus] = useState<OptionType>()
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 1000)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        updateState({
          filter: {
            ...initialFilterVoucherCategory.filter,
            name: searchTerm,
            set_name: Boolean(searchTerm),
            status: selectedStatus?.value ?? false,
            set_status: Boolean(selectedStatus)
          },
          page: 1,
          ...updateState,
        })
      }
    },
    [debouncedSearchTerm] // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  )

  const handleFilterStatus = (e: OptionType) => {

    setSelectedStatus(e)
    updateState({
      filter: {
        ...initialFilterVoucherCategory.filter,
        name: searchTerm,
        set_name: Boolean(searchTerm),
        status: e?.value ?? false,
        set_status: Boolean(e)
      },
      page: 1,
      ...updateState,
    })

  }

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
      <div className='ms-8'>
        <DropdownSelect
          options={optionsMembershipStatus}
          placeholder='Status'
          isClearable
          value={selectedStatus ? selectedStatus : null}
          onChange={handleFilterStatus}
          type='filled'
        />
      </div>
    </div>
  )
}

export { VoucherCategorySearchComponent }

