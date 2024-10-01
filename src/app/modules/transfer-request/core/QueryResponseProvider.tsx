import {QUERIES, WithChildren, WITPaginationState} from '@/_metronic/helpers'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {FilterTransfer, initialFilter, Transfer} from './_models'
import {getTransfers} from './_requests'
import {useQueryRequest} from './QueryRequestProvider'
import {useAuth} from '../../auth'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {refetch: () => {}, isLoading: false, request: initialFilter}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type ProductQueryResponseContextProps = {
  response?: BaseResponse<Array<Transfer>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterTransfer>
}

function createResponseContext<T>(initialState: ProductQueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext = createResponseContext<Transfer>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useQueryRequest()
  const [request, setRequest] = useState<BaseRequest<FilterTransfer>>(state)
  const updatedQuery = useMemo(() => state, [state])

  const {currentUser} = useAuth()

  const outlet = useMemo(() => {
    return currentUser?.detail_data?.outlet
  }, [currentUser])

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
    `${QUERIES.TRANSFER_LIST}-${JSON.stringify({
      ...request,
      filter: {
        ...request.filter,
        outlet_request_guid: outlet?.guid,
        set_outlet_request_guid: true,
      },
    })}`,
    () => {
      // if (request.filter?.set_outlet_request_guid)
      return getTransfers({
        ...request,
        filter: {
          ...request.filter,
          outlet_request_guid: outlet?.guid,
          set_outlet_request_guid: true,
        },
      })
    },
    {cacheTime: 0, keepPreviousData: true, refetchOnWindowFocus: false, enabled: Boolean(outlet)}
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
  useQueryResponsePagination,
}
