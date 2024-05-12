import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterBmoProduct, initialFilter} from './_models'

type BmoProductQueryRequestContextProps = {
  state: BaseRequest<FilterBmoProduct>
  updateState: (updates: Partial<BaseRequest<FilterBmoProduct>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<BmoProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterBmoProduct>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterBmoProduct>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterBmoProduct>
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
