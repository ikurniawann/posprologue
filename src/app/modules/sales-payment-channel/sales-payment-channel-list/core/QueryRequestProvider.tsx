import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterReportByPaymentChannel, initialFilterReportByPaymentChannel } from './_models'

type ReportByProductQueryRequestContextProps = {
  state: FilterReportByPaymentChannel
  updateState: (updates: Partial<FilterReportByPaymentChannel>) => void
}

const initialQueryRequest = {
  state: initialFilterReportByPaymentChannel,
  updateState: () => {},
}

const QueryRequestContext = createContext<ReportByProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterReportByPaymentChannel>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilterReportByPaymentChannel>) => {
    const updatedState = {...state, ...updates} as FilterReportByPaymentChannel
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export {QueryRequestProvider, useQueryRequest}