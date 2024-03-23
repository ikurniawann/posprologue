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
import {
  FilterProduct,
  initialFilter,
  initialFilterProductByVariant,
  Product,
  ProductByVariantQueryResponse,
} from './_models'
import {getProducts, getProductVariantMobile} from './_requests'
import {ProductTreatmentRequest} from '../../order/core/_models'
import {useProductPrice} from './PriceProvider'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {
  refetch: () => {},
  isLoading: false,
  request: initialFilterProductByVariant,
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type ProductQueryResponseContextProps = {
  response?: ProductByVariantQueryResponse | undefined
  refetch: () => void
  isLoading: boolean
  request: ProductTreatmentRequest
}

function createResponseContext<T>(initialState: ProductQueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext = createResponseContext<Product>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state, keyword, filterValue} = useQueryRequest()
  const [request, setRequest] = useState<ProductTreatmentRequest>(state)
  const updatedQuery = useMemo(() => state, [state])
  const enabledQuery: boolean = isNotEmpty(request.filter?.outlet_id)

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
    `${QUERIES.PRODUCT_PRICE_LIST}-${JSON.stringify({
      ...request,
      limit: 1000,
      filter: {...request.filter, set_outlet_id: Boolean(request.filter?.outlet_id)},
    })}`,
    () => {
      return getProductVariantMobile({
        ...request,
        limit: 1000,
        filter: {...request.filter, set_outlet_id: Boolean(request.filter?.outlet_id)},
      })
    },
    {cacheTime: 0, enabled: enabledQuery, keepPreviousData: false, refetchOnWindowFocus: false}
  )

  const realData = useMemo(() => {
    let filteredData = response?.response?.data
    if (keyword) {
      filteredData = response?.response?.data?.filter((x) =>
        x.name?.toLowerCase().includes(keyword?.toLowerCase())
      )
    }

    if (filterValue?.category_id) {
      filteredData = response?.response?.data?.filter(
        (x) => x.category?.id === filterValue?.category_id
      )
    }

    if (filterValue?.name) {
      filteredData = response?.response?.data?.filter((x) =>
        x.name?.toLowerCase().includes((filterValue?.name || '').toLowerCase())
      )
    }

    return {
      ...response,
      response: {
        ...response?.response,
        data: filteredData,
      },
    }

    // return response
  }, [response, keyword, filterValue])

  return (
    <QueryResponseContext.Provider
      value={{isLoading: isFetching, refetch, response: realData, request}}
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
