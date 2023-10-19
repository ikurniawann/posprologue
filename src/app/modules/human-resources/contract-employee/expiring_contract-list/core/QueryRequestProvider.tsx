import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { initialFilterExpiringTwoMonth, FilterContractEmployee } from '../../core/_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterContractEmployee>
  updateState: (updates: Partial<BaseRequest<FilterContractEmployee>>) => void
}

const initialQueryRequest = {
  state: initialFilterExpiringTwoMonth,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterContractEmployee>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterContractEmployee>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterContractEmployee>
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
