/* eslint-disable react-hooks/exhaustive-deps */
import { QUERIES, WITPaginationState, WithChildren } from '@/_metronic/helpers'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  AttendanceReport,
  FilterAttendanceReport,
  initialFilterAttendanceReportMonthly,
} from '@/app/modules/human-resources/attendance/core/_models'
import { getAttendanceReportMonthly } from '@/app/modules/human-resources/attendance/core/_requests'
import { FC, createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useQueryRequest } from './QueryRequestProvider'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {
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

const QueryResponseContext = createResponseContext<AttendanceReport>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useQueryRequest()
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
    <QueryResponseContext.Provider value={{isLoading: isFetching, refetch, response, request}}>
      {children}
    </QueryResponseContext.Provider>
  )
}

const useQueryResponse = () => useContext(QueryResponseContext)

const useQueryResponseData = () => {
  const {response} = useQueryResponse()
  if (!response) {
    return []
  }

  return response?.response?.data || []
}

const useQueryResponsePagination = () => {
  const defaultPaginationState: WITPaginationState = {
    page: 1,
    pageSize: 10,
    totalCount: 1,
  }

  const {response} = useQueryResponse()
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

const useQueryResponseLoading = (): boolean => {
  const {isLoading} = useQueryResponse()
  return isLoading
}

export {
  QueryResponseProvider,
  useQueryResponse,
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination
}

