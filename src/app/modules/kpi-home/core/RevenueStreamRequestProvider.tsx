import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterKpiRevenueStream, FilterReportKpiSummary, initialFilterReportKpiSummary, initialFilterRevenueStream } from './_models'

type RevenueStreamRequestContextProps = {
  state: FilterKpiRevenueStream
  updateState: (updates: Partial<FilterKpiRevenueStream>) => void
}

const initialQueryRequest = {
  state: initialFilterRevenueStream,
  updateState: () => {},
}

const RevenueStreamRequestContext = createContext<RevenueStreamRequestContextProps>(initialQueryRequest)

const RevenueStreamRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterKpiRevenueStream>(initialQueryRequest.state)
  
  const updateState = (updates: Partial<FilterKpiRevenueStream>) => {
    const updatedState = {...state, ...updates} as FilterKpiRevenueStream
    setState(updatedState)
  }

  return (
    <RevenueStreamRequestContext.Provider value={{state, updateState}}>
      {children}
    </RevenueStreamRequestContext.Provider>
  )
}

const useRevenueStreamRequest = () => useContext(RevenueStreamRequestContext)
export {RevenueStreamRequestProvider, useRevenueStreamRequest}