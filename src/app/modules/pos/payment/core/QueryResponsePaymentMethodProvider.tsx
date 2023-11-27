/* eslint-disable react-hooks/exhaustive-deps */
import {FC, useContext, useState, useEffect, useMemo, createContext} from 'react'
import {useQuery} from 'react-query'
import {useQueryPaymentMethodRequest} from './QueryRequestPaymentMethodProvider'
import {PaymentChannel, FilterPaymentChannel, initialFilter} from './_model_payment_methods'
import {getPaymentChannels} from './_request_payment_methods'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  WithChildren,
  QUERIES,
  PaginationState,
  initialQueryState,
  WITPaginationState,
} from '@/_metronic/helpers'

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
type PaymentChannelQueryResponseContextProps = {
  response?: BaseResponse<Array<PaymentChannel>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterPaymentChannel>
}

function createResponseContext<T>(initialState: PaymentChannelQueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext = createResponseContext<PaymentChannel>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponsePaymentMethodProvider: FC<WithChildren> = ({children}) => {
  const {state} = useQueryPaymentMethodRequest()
  const [request, setRequest] = useState<BaseRequest<FilterPaymentChannel>>(state)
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
    `${QUERIES.PAYMENT_CHANNEL_LIST}-${JSON.stringify(request)}`,
    () => {
      return getPaymentChannels(request)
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
  QueryResponsePaymentMethodProvider,
  useQueryResponse,
  useQueryResponseData,
  useQueryResponsePagination,
  useQueryResponseLoading,
}
