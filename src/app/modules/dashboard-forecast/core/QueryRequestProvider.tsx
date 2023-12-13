import { WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext, useState } from 'react'
import { FilterReportSalesBudget, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: FilterReportSalesBudget
  updateState: (updates: Partial<FilterReportSalesBudget>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterReportSalesBudget>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilterReportSalesBudget>) => {
    const updatedState = {...state, ...updates} as FilterReportSalesBudget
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

