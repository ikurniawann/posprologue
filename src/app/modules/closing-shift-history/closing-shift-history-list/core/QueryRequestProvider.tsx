import { WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext, useState } from 'react'
import { FilterReportTransactionClosed, initialFilterClosed } from '@/app/modules/report-transaction/core/_models'

type ProductQueryRequestContextProps = {
  state: FilterReportTransactionClosed
  updateState: (updates: Partial<FilterReportTransactionClosed>) => void
}

const initialQueryRequest = {
  state: initialFilterClosed,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterReportTransactionClosed>(
    initialQueryRequest.state
  )

  const updateState = (updates: Partial<FilterReportTransactionClosed>) => {
    const updatedState = {...state, ...updates} as FilterReportTransactionClosed
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export { QueryRequestProvider, useQueryRequest }

