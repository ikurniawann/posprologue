import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRedeemPoint, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterRedeemPoint>
  updateState: (updates: Partial<BaseRequest<FilterRedeemPoint>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRedeemPoint>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRedeemPoint>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRedeemPoint>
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