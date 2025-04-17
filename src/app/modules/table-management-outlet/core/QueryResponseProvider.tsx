import {
  QUERIES,
  WithChildren,
  WITPaginationState
} from '@/_metronic/helpers'
import { createContext, FC, useContext, useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { BaseResponse } from '../../../../_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '../../../../_metronic/helpers/crud-helper/base-request'
import { FilterTableOutlet, initialFilterTableOutlet, TableOutlet } from './_models'
import { getTableOutlet } from './_requests'
import { useQueryRequest } from './QueryRequestProvider'
import { useParams } from 'react-router-dom'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {
  refetch: () => {},
  isLoading: false,
  request: initialFilterTableOutlet,
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type ProductQueryResponseContextProps = {
  response?: BaseResponse<Array<TableOutlet>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterTableOutlet>
}

function createResponseContext<T>(initialState: ProductQueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext = createResponseContext<TableOutlet>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {id} = useParams()
  console.log("id response", id)
  const {state, updateState} = useQueryRequest()
  const [request, setRequest] = useState<BaseRequest<FilterTableOutlet>>(state)
  const updatedQuery = useMemo(() => state, [state])
  console.log({updatedQuery})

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
    `${QUERIES.TABLE_OUTLET_LIST}-${JSON.stringify(request)}`,
    () => {
      setRequest(prevRequest => ({
        ...prevRequest,
        filter: {
          ...prevRequest.filter,
          set_outlet_guid: Boolean(id),
          outlet_guid_value: id
        }
      }));

      return getTableOutlet(request)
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
