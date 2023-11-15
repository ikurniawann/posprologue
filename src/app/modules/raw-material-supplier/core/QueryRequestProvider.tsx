import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useState} from 'react'
import {FilterSupplier, initialFilter} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterSupplier>
  updateState: (updates: Partial<BaseRequest<FilterSupplier>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterSupplier>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterSupplier>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterSupplier>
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
