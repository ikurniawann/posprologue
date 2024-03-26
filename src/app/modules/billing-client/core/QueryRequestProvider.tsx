import { FC, useState, createContext, useContext } from 'react'
import { WithChildren } from '@/_metronic/helpers'
import { FilteReportBillingClient, initialFilterReportBillingClient } from './_models'

type ReportByOutletQueryRequestContextProps = {
  state: FilteReportBillingClient
  updateState: (updates: Partial<FilteReportBillingClient>) => void
}

const initialQueryRequest = {
  state: initialFilterReportBillingClient,
  updateState: () => { },
}

const QueryRequestContext =
  createContext<ReportByOutletQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({ children }) => {
  const [state, setState] = useState<FilteReportBillingClient>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilteReportBillingClient>) => {
    const updatedState = { ...state, ...updates } as FilteReportBillingClient
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{ state, updateState }}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export { QueryRequestProvider, useQueryRequest }
