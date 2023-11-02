import {createContext, FC, useContext, useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {
  initialQueryState,
  isNotEmpty,
  PaginationState,
  QUERIES,
  WithChildren,
  WITPaginationState,
} from '@/_metronic/helpers'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {useQueryRequest} from './QueryRequestProvider'
import {FilterRawMaterialPrice, initialFilter, RawMaterialPrice} from './_models'
import {getRawMaterialPrices} from './_requests'
import {getRawMaterials} from '../../raw-material/core/_requests'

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
type RawMaterialQueryResponseContextProps = {
  response?: BaseResponse<Array<RawMaterialPrice>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterRawMaterialPrice>
}

function createResponseContext<T>(initialState: RawMaterialQueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext = createResponseContext<RawMaterialPrice>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useQueryRequest()
  const [request, setRequest] = useState<BaseRequest<FilterRawMaterialPrice>>(state)
  const updatedQuery = useMemo(() => state, [state])
  const enabledQuery: boolean = isNotEmpty(request.filter?.outlet_id)

  useEffect(() => {
    if (request !== updatedQuery) {
      setRequest(updatedQuery)
    }
  }, [updatedQuery])

  // const {
  //   isFetching,
  //   refetch,
  //   data: response,
  // } = useQuery(
  //   `${QUERIES.RAW_MATERIAL_LIST}-price-${JSON.stringify(request)}`,
  //   () => {
  //     return getRawMaterialPrices(request)
  //   },
  //   {cacheTime: 0, keepPreviousData: true, refetchOnWindowFocus: false, enabled: enabledQuery}
  // )

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.RAW_MATERIAL_LIST}-price-${JSON.stringify(request)}`,
    () => {
      return getRawMaterials({
        // return getRawMaterialPrices({
        ...request,
        filter: {...request.filter, set_sku: false},
        // filter: {...request.filter, set_outlet_id: Boolean(request.filter?.outlet_id)},
      })
    },
    {cacheTime: 0, keepPreviousData: true, refetchOnWindowFocus: false, enabled: enabledQuery}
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
  useQueryResponsePagination,
  useQueryResponseLoading,
}
