import { QUERIES, WithChildren, WITPaginationState } from '@/_metronic/helpers'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import {
  AttendanceReport,
  FilterAttendanceReport,
  initialFilterAttendanceReportDaily,
} from './_models'
import { getAttendanceReportDaily } from './_requests'
import { useDailyQueryRequest } from './DailyQueryRequestProvider'

/**
 * Begin: Initial Values
 */
export const initialDailyQueryResponse = {
  refetch: () => {},
  isLoading: false,
  request: initialFilterAttendanceReportDaily,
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

const DailyQueryResponseContext = createResponseContext<AttendanceReport>(initialDailyQueryResponse)

/**
 * Begin: The Provider
 */
const DailyQueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useDailyQueryRequest()
  const [request, setRequest] = useState<BaseRequest<FilterAttendanceReport>>(state)
  const updatedQuery = useMemo(() => state, [state])

  useEffect(() => {
    if (request !== updatedQuery) {
      setRequest(updatedQuery)
    }
  }, [updatedQuery])

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.ATTENDANCE_REPORT_DAILY}-${JSON.stringify(request)}`,
    () => {
      if (request.filter?.brand_name && request.filter?.brand_name?.length > 0)
        return getAttendanceReportDaily(request)
    },
    {cacheTime: 0, keepPreviousData: true, refetchOnWindowFocus: false}
  )

  return (
    <DailyQueryResponseContext.Provider value={{isLoading: isFetching, refetch, response, request}}>
      {children}
    </DailyQueryResponseContext.Provider>
  )
}

const useDailyQueryResponse = () => useContext(DailyQueryResponseContext)

const useDailyQueryResponseData = () => {
  const {response} = useDailyQueryResponse()
  if (!response) {
    return []
  }

  return response?.response?.data || []
}

const useDailyQueryResponsePagination = () => {
  const defaultPaginationState: WITPaginationState = {
    page: 1,
    pageSize: 10,
    totalCount: 1,
  }

  const {response} = useDailyQueryResponse()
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

const useDailyQueryResponseLoading = (): boolean => {
  const {isLoading} = useDailyQueryResponse()
  return isLoading
}

export {
  DailyQueryResponseProvider,
  useDailyQueryResponse,
  useDailyQueryResponseData,
  useDailyQueryResponseLoading,
  useDailyQueryResponsePagination
}

