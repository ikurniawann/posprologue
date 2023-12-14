import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterReportKpiSummary, initialFilterReportKpiSummary } from './_models'

type DetailRequestContextProps = {
  state: FilterReportKpiSummary
  updateState: (updates: Partial<FilterReportKpiSummary>) => void
}

const initialQueryRequest = {
  state: initialFilterReportKpiSummary,
  updateState: () => {},
}

const DetailRequestContext = createContext<DetailRequestContextProps>(initialQueryRequest)

const DetailRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterReportKpiSummary>(initialQueryRequest.state)
  
  const updateState = (updates: Partial<FilterReportKpiSummary>) => {
    const updatedState = {...state, ...updates} as FilterReportKpiSummary
    setState(updatedState)
  }

  return (
    <DetailRequestContext.Provider value={{state, updateState}}>
      {children}
    </DetailRequestContext.Provider>
  )
}

const useDetailRequest = () => useContext(DetailRequestContext)
export {DetailRequestProvider, useDetailRequest}