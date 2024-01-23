import { QUERIES, WithChildren, WITPaginationState } from '@/_metronic/helpers'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import {
  AttendanceReport,
  FilterAttendanceReport,
  initialFilterAttendanceReportMonthly
} from './_models'
import { getAttendanceReportMonthly } from './_requests'
import { useMonthlyQueryRequest } from './QueryRequestProvider'

/**
 * Begin: Initial Values
 */
export const initialMonthlyQueryResponse = {
  refetch: () => {},
  isLoading: false,
  request: initialFilterAttendanceReportMonthly,
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type QueryResponseContextProps = {
  response?: BaseResponse<Array<AttendanceReport>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterAttendanceReport>
}

function createResponseContext<T>(initialState: QueryResponseContextProps) {
  return createContext(initialState)
}

const MonthlyQueryResponseContext = createResponseContext<AttendanceReport>(
  initialMonthlyQueryResponse
)

/**
 * Begin: The Provider
 */
const MonthlyQueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useMonthlyQueryRequest()
  const [request, setRequest] = useState<BaseRequest<FilterAttendanceReport>>(state)
  const updatedQuery = useMemo(() => state, [state])

  useEffect(() => {
    if (request !== updatedQuery) {
      if (request.filter?.brand_name) setRequest(updatedQuery)
    }
  }, [updatedQuery])

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.ATTENDANCE_REPORT_MONTHLY}-${JSON.stringify(request)}`,
    () => {
      if (request.filter?.brand_name && request.filter?.brand_name?.length > 0)
        return getAttendanceReportMonthly(request)
    },
    {cacheTime: 0, keepPreviousData: true, refetchOnWindowFocus: false}
  )

  return (
    <MonthlyQueryResponseContext.Provider
      value={{isLoading: isFetching, refetch, response, request}}
    >
      {children}
    </MonthlyQueryResponseContext.Provider>
  )
}

const useMonthlyQueryResponse = () => useContext(MonthlyQueryResponseContext)

const useMonthlyQueryResponseData = () => {
  const {response} = useMonthlyQueryResponse()
  if (!response) {
    return []
  }

  return response?.response?.data || []
}

const useMonthlyQueryResponsePagination = () => {
  const defaultPaginationState: WITPaginationState = {
    page: 1,
    pageSize: 10,
    totalCount: 1,
  }

  const {response} = useMonthlyQueryResponse()
  if (!response || !response.response) {
    return defaultPaginationState
  }
  const res = response.response
  return {
    page: res.current_page,
    pageSize: res.limit,
    totalCount: res.total_data,
  } as WITPaginationState
}

const useMonthlyQueryResponseLoading = (): boolean => {
  const {isLoading} = useMonthlyQueryResponse()
  return isLoading
}

export {
  MonthlyQueryResponseProvider,
  useMonthlyQueryResponse,
  useMonthlyQueryResponseData,
  useMonthlyQueryResponseLoading,
  useMonthlyQueryResponsePagination
}

