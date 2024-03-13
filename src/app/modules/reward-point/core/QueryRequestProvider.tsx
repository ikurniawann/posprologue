import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRewardPoint, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterRewardPoint>
  updateState: (updates: Partial<BaseRequest<FilterRewardPoint>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRewardPoint>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRewardPoint>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRewardPoint>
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