import {isNotEmpty, QUERIES, WithChildren, WITPaginationState} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {Sidebar, SidebarListResponse} from './_models'
import {getSidebars} from './_requests'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {
  refetch: () => {},
  isLoading: false,
  keyword: '',
  setKeyword: () => {},
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type SidebarQueryResponseContextProps = {
  response?: SidebarListResponse | undefined
  refetch: () => void
  isLoading: boolean
  keyword: string
  setKeyword: (value: string) => void
}

function createResponseContext<T>(initialState: SidebarQueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext = createResponseContext<Sidebar>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponseProvider: FC<WithChildren> = ({children}) => {
  const [keyword, setKeyword] = useState<string>('')
  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    QUERIES.SIDEBAR_LIST,
    () => {
      return getSidebars()
    },
    {cacheTime: 0, keepPreviousData: true, refetchOnWindowFocus: false}
  )

  return (
    <QueryResponseContext.Provider
      value={{isLoading: isFetching, refetch, response, keyword, setKeyword}}
    >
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
  useQueryResponsePagination,
  useQueryResponseLoading,
}
