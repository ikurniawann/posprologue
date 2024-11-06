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
import {FilterProductPrice, initialFilterProductPrice, ProductPrice} from './_models'
import {useProductPriceRequest} from './ProductPriceRequestProvider'
import {getProductPrices} from './_requests'

/**
 * Begin: Initial Values
 */
export const initialProductPriceResponse = {
  refetch: () => {},
  isLoading: false,
  request: initialFilterProductPrice,
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type ProductPriceResponseContextProps = {
  response?: BaseResponse<Array<ProductPrice>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterProductPrice>
}

function createResponseContext<T>(initialState: ProductPriceResponseContextProps) {
  return createContext(initialState)
}

const ProductPriceResponseContext = createResponseContext<ProductPrice>(initialProductPriceResponse)

/**
 * Begin: The Provider
 */
const ProductPriceResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useProductPriceRequest()
  const [request, setRequest] = useState<BaseRequest<FilterProductPrice>>(state)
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
    `${QUERIES.PRODUCT_LIST}-${JSON.stringify(request)}`,
    () => {
      return getProductPrices(request)
    },
    {
      cacheTime: 0,
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      enabled: Boolean(request?.filter?.outlet_id),
    }
  )

  return (
    <ProductPriceResponseContext.Provider
      value={{isLoading: isFetching, refetch, response, request}}
    >
      {children}
    </ProductPriceResponseContext.Provider>
  )
}

const useProductPriceResponse = () => useContext(ProductPriceResponseContext)

const useProductPriceResponseData = () => {
  const {response} = useProductPriceResponse()
  if (!response) {
    return []
  }

  return response?.response?.data || []
}

const useProductPriceResponsePagination = () => {
  const defaultPaginationState: WITPaginationState = {
    page: 1,
    pageSize: 10,
    totalCount: 1,
  }

  const {response} = useProductPriceResponse()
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

const useProductPriceResponseLoading = (): boolean => {
  const {isLoading} = useProductPriceResponse()
  return isLoading
}

export {
  ProductPriceResponseProvider,
  useProductPriceResponse,
  useProductPriceResponseData,
  useProductPriceResponsePagination,
  useProductPriceResponseLoading,
}
