import {QUERIES, WithChildren, WITPaginationState} from '@/_metronic/helpers'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {
  AttendanceReport,
  FilterAttendanceReport,
  initialFilterAttendanceReportDaily,
  initialFilterAttendanceReportMonthly,
} from './_models'
import {getAttendanceReportDaily, getAttendanceReportMonthly} from './_requests'
import {useDailyQueryRequest, useMonthlyQueryRequest} from './QueryRequestProvider'

/**
 * Begin: Initial Values
 */
  export const initialMonthlyQueryResponse = {
    refetch: () => {},
    isLoading: false,
    request: initialFilterAttendanceReportMonthly,
  }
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

const MonthlyQueryResponseContext = createResponseContext<AttendanceReport>(
  initialMonthlyQueryResponse
)
const DailyQueryResponseContext = createResponseContext<AttendanceReport>(initialDailyQueryResponse)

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

const useMonthlyQueryResponse = () => useContext(MonthlyQueryResponseContext)
const useDailyQueryResponse = () => useContext(DailyQueryResponseContext)

const useMonthlyQueryResponseData = () => {
  const {response} = useMonthlyQueryResponse()
  if (!response) {
    return []
  }

  return response?.response?.data || []
}
const useDailyQueryResponseData = () => {
  const {response} = useDailyQueryResponse()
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

const useMonthlyQueryResponseLoading = (): boolean => {
  const {isLoading} = useMonthlyQueryResponse()
  return isLoading
}

const useDailyQueryResponseLoading = (): boolean => {
  const {isLoading} = useDailyQueryResponse()
  return isLoading
}

export {
  DailyQueryResponseProvider,
  MonthlyQueryResponseProvider,
  useDailyQueryResponse,
  useDailyQueryResponseData,
  useDailyQueryResponseLoading,
  useDailyQueryResponsePagination,
  useMonthlyQueryResponse,
  useMonthlyQueryResponseData,
  useMonthlyQueryResponseLoading,
  useMonthlyQueryResponsePagination,
}
