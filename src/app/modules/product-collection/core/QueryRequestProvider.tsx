import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterProductCollection, initialFilter} from './_models'

type ProductCollectionQueryRequestContextProps = {
  state: BaseRequest<FilterProductCollection>
  updateState: (updates: Partial<BaseRequest<FilterProductCollection>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext =
  createContext<ProductCollectionQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterProductCollection>>(
    initialQueryRequest.state
  )

  const updateState = (updates: Partial<BaseRequest<FilterProductCollection>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterProductCollection>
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
