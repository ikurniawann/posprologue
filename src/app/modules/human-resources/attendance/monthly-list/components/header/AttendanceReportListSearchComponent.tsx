/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'
import {KTIcon, useDebounce} from '@/_metronic/helpers'
import {initialFilterOutletContract} from '@/app/modules/partnership-contract/core/_models'
import { useMonthlyQueryRequest } from '../../../core/QueryRequestProvider'

const AttendanceReportListSearchComponent = () => {
  const {updateState} = useMonthlyQueryRequest()
  const [searchTerm, setSearchTerm] = useState<string>('')
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 200)
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        // updateState({
        //   filter: {
        //     ...initialFilterOutletContract.filter,
        //     outlet_guid: searchTerm,
        //     set_outlet_guid: Boolean(searchTerm),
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
      {/* begin::Search */}
      <div className='d-flex align-items-center position-relative my-1'>
        <h3 className='card-title align-items-start flex-column'>
          <span className='card-label fw-bold fs-3 mb-1'>Attendance by Month</span>
          {/* <span className='text-muted mt-1 fw-semibold fs-7'>Over 500 new products</span> */}
        </h3>
      </div>
      {/* end::Search */}
    </div>
  )
}

export {AttendanceReportListSearchComponent}
