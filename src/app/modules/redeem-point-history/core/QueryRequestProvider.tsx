import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRedeemPointHistory, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterRedeemPointHistory>
  updateState: (updates: Partial<BaseRequest<FilterRedeemPointHistory>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRedeemPointHistory>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRedeemPointHistory>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRedeemPointHistory>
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