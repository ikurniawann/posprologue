/* eslint-disable react-hooks/exhaustive-deps */
import {FC, useContext, useState, useEffect, useMemo} from 'react'
import {useQuery} from 'react-query'
import {
  createResponseContext,
  initialQueryResponse,
  initialQueryState,
  PaginationState,
  QUERIES,
  stringifyRequestQuery,
  WithChildren,
} from '../../../../../_metronic/helpers'
import {useQueryRequest} from './QueryRequestProvider'
import { EmployeeModel, FilterModel } from './_models'
import { getEmployees } from './_requests'

const QueryResponseContext = createResponseContext<EmployeeModel>(initialQueryResponse)
const QueryResponseProvider: FC<WithChildren> = ({children}) => {
  const {state} = useQueryRequest()
  const [query, setQuery] = useState<string>(stringifyRequestQuery(state))
  const updatedQuery = useMemo(() => stringifyRequestQuery(state), [state])

  useEffect(() => {
    if (query !== updatedQuery) {
      setQuery(updatedQuery)
    }
  }, [updatedQuery])

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.USERS_LIST}-${query}`,
    () => {
      return getEmployees({
        filter: {
          set_guid: false,
          guid: '',
          set_fullname: false,
          fullname: '',
          set_nickname: false,
          nickname: '',
          set_gender: false,
          gender: '',
          set_marital: false,
          marital: '',
          set_education: false,
          education: '',
          set_join_date: false,
          join_date: '',
          set_nik: false,
          nik: '',
          set_id_card: false,
          id_card: '',
          set_email: false,
          email: '',
          set_phone_number: false,
          phone_number: '',
          set_job_id: false,
          job_id: '',
          set_department_id: false,
          department_id: '',
          set_group_id: false,
          group_id: '',
          set_brand_id: false,
          brand_id: '',
          set_status: false,
          status: ''
        },
        limit: 10,
        page: 1,
        order: 'created_at',
        sort: 'DESC'
      })
    },
    {cacheTime: 0, keepPreviousData: true, refetchOnWindowFocus: false}
  )

  return (
    <QueryResponseContext.Provider value={{isLoading: isFetching, refetch, response, query}}>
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

  return response?.data || []
}

const useQueryResponsePagination = () => {
  const defaultPaginationState: PaginationState = {
    links: [],
    ...initialQueryState,
  }

  const {response} = useQueryResponse()
  if (!response || !response.payload || !response.payload.pagination) {
    return defaultPaginationState
  }

  return response.payload.pagination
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
