import {isNotEmpty, QUERIES, WithChildren} from '@/_metronic/helpers'
import {FC, createContext, useContext, useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {useParams} from 'react-router-dom'
import {FilterReportKpiSummary, initialFilterReportKpiSummary, ReportKpiSummary} from './_models'
import {getReportKpiEmployeeSummary} from './_requests'
import { useDetailRequest } from '@/app/modules/kpi-home/core/DetailRequestProvider'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export const initialQueryResponse = {refetch: () => {}, isLoading: false, request: initialFilterReportKpiSummary}

type DetailResponseContextProps = {
  response?: BaseResponse<ReportKpiSummary> | undefined
  refetch: () => void
  isLoading: boolean
  request: FilterReportKpiSummary
}

function createResponseContext<T>(initialState: DetailResponseContextProps) {
  return createContext(initialState)
}

const DetailResponseContext = createResponseContext<ReportKpiSummary>(initialQueryResponse)

const DetailResponseProvider: FC<WithChildren> = ({children}) => {
  const {id} = useParams()
  const {state} = useDetailRequest()
  const enabledQuery: boolean = isNotEmpty(id)

  const [request, setRequest] = useState<FilterReportKpiSummary>({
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
    `${QUERIES.REPORT_KPI_EMPLOYEE}-${JSON.stringify(request)}`,
    () => {
      return getReportKpiEmployeeSummary(request)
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
    <DetailResponseContext.Provider value={{isLoading: isFetching, refetch, response, request}}>
      {children}
    </DetailResponseContext.Provider>
  )
}

const useDetailResponse = () => useContext(DetailResponseContext)

const useDetailResponseData = () => {
  const {response} = useDetailResponse()
  if (!response) {
    return null
  }

  return response?.response?.data || null
}

export {DetailResponseProvider, useDetailResponse, useDetailResponseData}
