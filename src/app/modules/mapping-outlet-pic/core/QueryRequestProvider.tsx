import {FC, useState, createContext, useContext} from 'react'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterMappingOutletPic, initialFilter } from './_models'
import { WithChildren } from '@/_metronic/helpers'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterMappingOutletPic>
  updateState: (updates: Partial<BaseRequest<FilterMappingOutletPic>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterMappingOutletPic>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterMappingOutletPic>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterMappingOutletPic>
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