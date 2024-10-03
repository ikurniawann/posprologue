import {createContext, FC, useContext, useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {
  initialQueryState,
  PaginationState,
  QUERIES,
  WithChildren,
  WITPaginationState,
} from '@/_metronic/helpers'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  FilterRawMaterialStockOpname,
  FilterRawMaterialStockOpnameDetail,
  initialFilterDetail,
  RawMaterialStockOpname,
  RawMaterialStockOpnameDetail,
} from './_models'
import {
  FilterRawMaterialStock,
  initialFilter,
  RawMaterialStock,
} from '@/app/modules/raw-material-stock/core/_models'
import {getRawMaterialStocks} from '@/app/modules/raw-material-stock/core/_requests'
import {getRawMaterialStockOpnameDetailList} from '@/app/modules/raw-material-stock-opname/core/_requests'
import {useStockOpnameDetailRequest} from '@/app/modules/raw-material-stock-opname/core/ListStockOpnameDetailRequestProvider'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {
  refetch: () => {},
  isLoading: false,
  request: initialFilterDetail,
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type ListStockOpnameQueryResponseContextProps = {
  response?: BaseResponse<Array<RawMaterialStockOpnameDetail>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterRawMaterialStockOpnameDetail>
}

function createResponseContext<T>(initialState: ListStockOpnameQueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext =
  createResponseContext<RawMaterialStockOpnameDetail>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const ListStockOpnameDetailProvider: FC<WithChildren> = ({children}) => {
  const {state} = useStockOpnameDetailRequest()
  const [request, setRequest] = useState<BaseRequest<FilterRawMaterialStockOpnameDetail>>(state)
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
    `${QUERIES.RAW_MATERIAL_STOCK_OPNAME_LIST}-${JSON.stringify(request)}`,
    () => {
      return getRawMaterialStockOpnameDetailList(request)
    },
    {
      cacheTime: 0,
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      enabled: Boolean(request?.filter?.stock_opname_id),
    }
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
    pageSize: 10000,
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
  ListStockOpnameDetailProvider,
  useQueryResponse,
  useQueryResponseData,
  useQueryResponsePagination,
  useQueryResponseLoading,
}
