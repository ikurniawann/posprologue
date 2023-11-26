import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterChartofAccount, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterChartofAccount>
  updateState: (updates: Partial<BaseRequest<FilterChartofAccount>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterChartofAccount>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterChartofAccount>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterChartofAccount>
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