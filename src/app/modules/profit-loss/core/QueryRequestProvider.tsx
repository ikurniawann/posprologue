import {FC, useState, createContext, useContext} from 'react'
import { FilterProfitLoss, initialFilter } from './_models'
import { WithChildren } from '@/_metronic/helpers'

type ProductQueryRequestContextProps = {
  state: FilterProfitLoss
  updateState: (updates: Partial<FilterProfitLoss>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterProfitLoss>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilterProfitLoss>) => {
    const updatedState = {...state, ...updates} as FilterProfitLoss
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