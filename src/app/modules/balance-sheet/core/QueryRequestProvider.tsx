import {FC, useState, createContext, useContext} from 'react'
import { FilterBalanceSheet, initialFilter } from './_models'
import { WithChildren } from '@/_metronic/helpers'

type ProductQueryRequestContextProps = {
  state: FilterBalanceSheet
  updateState: (updates: Partial<FilterBalanceSheet>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterBalanceSheet>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilterBalanceSheet>) => {
    const updatedState = {...state, ...updates} as FilterBalanceSheet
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