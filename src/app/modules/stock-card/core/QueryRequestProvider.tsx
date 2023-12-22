import {FC, useState, createContext, useContext} from 'react'
import { FilterStockCard, initialFilter } from './_models'
import { WithChildren } from '@/_metronic/helpers'

type StockCardQueryRequestContextProps = {
  state: FilterStockCard
  updateState: (updates: Partial<FilterStockCard>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<StockCardQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterStockCard>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilterStockCard>) => {
    const updatedState = {...state, ...updates} as FilterStockCard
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