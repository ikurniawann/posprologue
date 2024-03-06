import { FilterRating, initialFilterRating, Rating } from '@/app/modules/rating-by-order/core/_models'
import { getRatings } from '@/app/modules/rating-by-order/core/_requests'
import { isNotEmpty, QUERIES, WithChildren, WITPaginationState } from '@/_metronic/helpers'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { useQueryRequest } from '@/app/modules/rating-by-order/core/QueryRequestProvider'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {
  refetch: () => { },
  isLoading: false,
  request: initialFilterRating,
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type ProductQueryResponseContextProps = {
  response?: BaseResponse<Array<Rating>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterRating>
}

function createResponseContext<T>(initialState: ProductQueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext = createResponseContext<Rating>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponseProvider: FC<WithChildren> = ({ children }) => {
  const { id } = useParams()
  const { state } = useQueryRequest()
  const [searchParam] = useSearchParams()
  const [request, setRequest] = useState<BaseRequest<FilterRating>>(state)
  const updatedQuery = useMemo(() => state, [state])
  const enabledQuery = useMemo(() => isNotEmpty(id), [id])

  const req = useMemo(() => {
    const reqParam = searchParam.get('req')
    if (reqParam) {
      const parsedReq = JSON.parse(atob(reqParam))
      return parsedReq
      // setRequest({ ...request, filter: parsedReq })
    }
    return undefined
  }, [searchParam])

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
    [
      `${QUERIES.RATING_LIST}-${JSON.stringify({
        ...request,
        ...req,
        filter: {
          ...request.filter,
          set_employee_guid: Boolean(id),
          employee_guid_value: id,
        },
      })}-${id}`,
    ],
    () => {
      return getRatings({
        ...request,
        filter: {
          ...request.filter,
          ...req,
          set_employee_guid: Boolean(id),
          employee_guid_value: id,
        },
      })
    },
    {
      enabled: enabledQuery && Boolean(req),
      cacheTime: 0,
      keepPreviousData: true,
      refetchOnWindowFocus: false,
    }
  )

  return (
    <QueryResponseContext.Provider value={{ isLoading: isFetching, refetch, response, request }}>
      {children}
    </QueryResponseContext.Provider>
  )
}

const useQueryResponse = () => useContext(QueryResponseContext)

const useQueryResponseData = () => {
  const { response } = useQueryResponse()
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

  return defaultPaginationState

  // const {response} = useQueryResponse()
  // if (!response || !response.payload || !response.payload.pagination) {
  //   return defaultPaginationState
  // }

  // return response.payload.pagination
}

const useQueryResponseLoading = (): boolean => {
  const { isLoading } = useQueryResponse()
  return isLoading
}

export {
  QueryResponseProvider,
  useQueryResponse,
  useQueryResponseData,
  useQueryResponsePagination,
  useQueryResponseLoading,
}
