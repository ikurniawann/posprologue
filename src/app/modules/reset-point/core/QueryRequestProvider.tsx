import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterResetPoint, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterResetPoint>
  updateState: (updates: Partial<BaseRequest<FilterResetPoint>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterResetPoint>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterResetPoint>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterResetPoint>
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