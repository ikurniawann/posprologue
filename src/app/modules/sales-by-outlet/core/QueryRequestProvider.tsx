import { FC, useState, createContext, useContext } from 'react'
import { WithChildren } from '@/_metronic/helpers'
import { FilterSalesByOutlet, initialFilterSalesByOutlet } from './_models'

type ReportByOutletQueryRequestContextProps = {
  state: FilterSalesByOutlet
  updateState: (updates: Partial<FilterSalesByOutlet>) => void
}

const initialQueryRequest = {
  state: initialFilterSalesByOutlet,
  updateState: () => { },
}

const QueryRequestContext =
  createContext<ReportByOutletQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({ children }) => {
  const [state, setState] = useState<FilterSalesByOutlet>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilterSalesByOutlet>) => {
    const updatedState = { ...state, ...updates } as FilterSalesByOutlet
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
