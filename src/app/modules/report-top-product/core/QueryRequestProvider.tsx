import { FC, useState, createContext, useContext } from 'react'
import { WithChildren } from '@/_metronic/helpers'
import { initialFilterReportTopProduct, ReportTopProductFilter } from './_model'

type ReportByOutletQueryRequestContextProps = {
  state: ReportTopProductFilter
  updateState: (updates: Partial<ReportTopProductFilter>) => void
}

const initialQueryRequest = {
  state: initialFilterReportTopProduct,
  updateState: () => { },
}

const QueryRequestContext =
  createContext<ReportByOutletQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({ children }) => {
  const [state, setState] = useState<ReportTopProductFilter>(initialQueryRequest.state)

  const updateState = (updates: Partial<ReportTopProductFilter>) => {
    const updatedState = { ...state, ...updates } as ReportTopProductFilter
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
