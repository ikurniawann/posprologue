import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useState} from 'react'
import {FilterTransfer, initialFilter} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterTransfer>
  updateState: (updates: Partial<BaseRequest<FilterTransfer>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterTransfer>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterTransfer>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterTransfer>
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
