import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useState} from 'react'
import {FilterStoreRequestTransfer, initialFilter} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterStoreRequestTransfer>
  updateState: (updates: Partial<BaseRequest<FilterStoreRequestTransfer>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterStoreRequestTransfer>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterStoreRequestTransfer>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterStoreRequestTransfer>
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
