import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterCms, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterCms>
  updateState: (updates: Partial<BaseRequest<FilterCms>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterCms>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterCms>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterCms>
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