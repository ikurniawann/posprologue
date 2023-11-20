import {FC, useState, createContext, useContext} from 'react'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRawMaterialStock, initialFilter } from './_models'
import { WithChildren } from '@/_metronic/helpers'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterRawMaterialStock>
  updateState: (updates: Partial<BaseRequest<FilterRawMaterialStock>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRawMaterialStock>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRawMaterialStock>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRawMaterialStock>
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