import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useState} from 'react'
import {FilterStoreRequestReceive, initialFilter} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterStoreRequestReceive>
  updateState: (updates: Partial<BaseRequest<FilterStoreRequestReceive>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterStoreRequestReceive>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterStoreRequestReceive>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterStoreRequestReceive>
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
