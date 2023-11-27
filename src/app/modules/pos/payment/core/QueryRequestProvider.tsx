import {FC, useState, createContext, useContext} from 'react'
import { Payment, initialPayment } from './_models'
import { WithChildren } from '@/_metronic/helpers'

type ProductQueryRequestContextProps = {
  state: Payment,
  updateState: (updates: Partial<Payment>) => void
}

const initialQueryRequest = {
  state: initialPayment,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<Payment>(initialQueryRequest.state)

  const updateState = (updates: Partial<Payment>) => {
    const updatedState = {...state, ...updates} as Payment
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