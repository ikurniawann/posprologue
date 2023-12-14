import {isNotEmpty, QUERIES, WithChildren} from '@/_metronic/helpers'
import {FC, createContext, useContext, useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {useParams} from 'react-router-dom'
import {FilterKpiRevenueStream, FilterReportKpiSummary, initialFilterReportKpiSummary, initialFilterRevenueStream, KpiRevenueStream, ReportKpiSummary} from './_models'
import {getReportKpiEmployeeSummary, getRevenueStreamOutlet} from './_requests'
import { useDetailRequest } from '@/app/modules/kpi-home/core/DetailRequestProvider'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { useRevenueStreamRequest } from '@/app/modules/kpi-home/core/RevenueStreamRequestProvider'

export const initialQueryResponse = {refetch: () => {}, isLoading: false, request: initialFilterRevenueStream}

type RevenueStreamOutletResponseContextProps = {
  response?: BaseResponse<Array<KpiRevenueStream>> | undefined
  refetch: () => void
  isLoading: boolean
  request: FilterKpiRevenueStream
}

function createResponseContext<T>(initialState: RevenueStreamOutletResponseContextProps) {
  return createContext(initialState)
}

const RevenueStreamOutletResponseContext = createResponseContext<KpiRevenueStream>(initialQueryResponse)

const RevenueStreamOutletResponseProvider: FC<WithChildren> = ({children}) => {
  const {id} = useParams()
  const {state} = useRevenueStreamRequest()
  const enabledQuery: boolean = isNotEmpty(id)

  const [request, setRequest] = useState<FilterKpiRevenueStream>({
    ...state,
    set_employee_id: true,
    employee_id: id
  })
  const updatedQuery = useMemo(() => state, [state])

  useEffect(() => {
    if (request !== updatedQuery) {
      setRequest(({
        ...updatedQuery,
        set_employee_id: true,
        employee_id: id
      }))
    }
  }, [updatedQuery])

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.KPI_REVENUE_STREAM}-outlet-${JSON.stringify(request)}`,
    () => {
      return getRevenueStreamOutlet(request)
    },
    {
      cacheTime: 0,
      refetchOnWindowFocus: false,
      keepPreviousData: true,
      enabled: enabledQuery,
      onError: (err) => {
        console.error(err)
      },
    }
  )

  return (
    <RevenueStreamOutletResponseContext.Provider value={{isLoading: isFetching, refetch, response, request}}>
      {children}
    </RevenueStreamOutletResponseContext.Provider>
  )
}

const useRevenueStreamOutletResponse = () => useContext(RevenueStreamOutletResponseContext)

const useRevenueStreamOutletResponseData = () => {
  const {response} = useRevenueStreamOutletResponse()
  if (!response) {
    return []
  }

  return response?.response?.data || []
}

export {RevenueStreamOutletResponseProvider, useRevenueStreamOutletResponse, useRevenueStreamOutletResponseData}
