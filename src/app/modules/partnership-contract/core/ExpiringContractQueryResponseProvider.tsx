import {
  QUERIES,
  WithChildren,
  WITPaginationState
} from '@/_metronic/helpers'
import { createContext, FC, useContext, useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { BaseResponse } from '../../../../_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '../../../../_metronic/helpers/crud-helper/base-request'
import { FilterOutletContract, initialFilterOutletContract, OutletContract } from './_models'
import { getOutletContracts } from './_requests'
import { useQueryRequest } from './ExpiringContractQueryRequestProvider'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {
  refetch: () => {},
  isLoading: false,
  request: initialFilterOutletContract,
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type ExpiringContractQueryResponseContextProps = {
  response?: BaseResponse<Array<OutletContract>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterOutletContract>
}

function createResponseContext<T>(initialState: ExpiringContractQueryResponseContextProps) {
  return createContext(initialState)
}

const ExpiringContractQueryResponseContext = createResponseContext<OutletContract>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const ExpiringContractQueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useQueryRequest()
  const [request, setRequest] = useState<BaseRequest<FilterOutletContract>>(state)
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
    `${QUERIES.OUTLET_CONTRACT_LIST}-expiring-${JSON.stringify(request)}`,
    () => {
      return getOutletContracts(request)
    },
    {cacheTime: 0, keepPreviousData: true, refetchOnWindowFocus: false}
  )

  return (
    <ExpiringContractQueryResponseContext.Provider value={{isLoading: isFetching, refetch, response, request}}>
      {children}
    </ExpiringContractQueryResponseContext.Provider>
  )
}

const useQueryResponse = () => useContext(ExpiringContractQueryResponseContext)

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
  ExpiringContractQueryResponseProvider,
  useQueryResponse,
  useQueryResponseData,
  useQueryResponseLoading,
  useQueryResponsePagination
}

