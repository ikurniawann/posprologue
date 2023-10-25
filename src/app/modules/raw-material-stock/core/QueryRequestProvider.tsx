import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterProduct, initialFilter} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterProduct>
  updateState: (updates: Partial<BaseRequest<FilterProduct>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterProduct>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterProduct>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterProduct>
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
