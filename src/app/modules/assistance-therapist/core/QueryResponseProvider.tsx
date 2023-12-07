import {QUERIES, WithChildren, WITPaginationState} from '@/_metronic/helpers'
import {createContext, FC, useContext, useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {BaseResponse} from '../../../../_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '../../../../_metronic/helpers/crud-helper/base-request'
import {
  AssistanceTherapist,
  FilterAssistanceTherapist,
  initialFilterAssistanceTherapist,
} from './_models'
import {getAssistanceTherapist} from './_requests'
import {useQueryRequest} from './QueryRequestProvider'
import {useDetailResponse} from './DetailResponseProvider'

/**
 * Begin: Initial Values
 */
export const initialQueryResponse = {
  refetch: () => {},
  isLoading: false,
  request: initialFilterAssistanceTherapist,
}

/**
 * Begin: Response Context
 *
 * It used for context response wrapper, so the response can
 * called everywhere, as long as it wrapped inside the context
 */
type QueryResponseContextProps = {
  response?: BaseResponse<Array<AssistanceTherapist>> | undefined
  refetch: () => void
  isLoading: boolean
  request: BaseRequest<FilterAssistanceTherapist>
}

function createResponseContext<T>(initialState: QueryResponseContextProps) {
  return createContext(initialState)
}

const QueryResponseContext = createResponseContext<AssistanceTherapist>(initialQueryResponse)

/**
 * Begin: The Provider
 */
const QueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useQueryRequest()
  const [request, setRequest] = useState<BaseRequest<FilterAssistanceTherapist>>(state)
  const updatedQuery = useMemo(() => state, [state])

  const {data} = useDetailResponse()
  const mappingOutlet = data?.map((x) => ({value: x.guid, label: x.name}))

  useEffect(() => {
    console.log(updatedQuery)
    if (request !== updatedQuery) {
      setRequest(updatedQuery)
    }
  }, [updatedQuery])

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.ASSISTANCE_THERAPIST_LIST}-${JSON.stringify({
      ...request,
      // filter: {},
    })}`,
    () => {
      return getAssistanceTherapist({
        ...request,
        // filter: {
        // ...request.filter,
        // outlet_guid_before_value: mappingOutlet?.map((x) => x.value || ''),
        // set_outlet_guid_before: true,
        // },
      })
    },
    {
      cacheTime: 0,
      enabled: Boolean(mappingOutlet?.length),
      keepPreviousData: true,
      refetchOnWindowFocus: false,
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
