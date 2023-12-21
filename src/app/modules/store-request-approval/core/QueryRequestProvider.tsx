import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useState} from 'react'
import {FilterStoreRequestApproval, initialFilter} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterStoreRequestApproval>
  updateState: (updates: Partial<BaseRequest<FilterStoreRequestApproval>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterStoreRequestApproval>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterStoreRequestApproval>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterStoreRequestApproval>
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
