import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterRawMaterialPrice, initialFilter} from './_models'

type RawMaterialQueryRequestContextProps = {
  state: BaseRequest<FilterRawMaterialPrice>
  updateState: (updates: Partial<BaseRequest<FilterRawMaterialPrice>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<RawMaterialQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRawMaterialPrice>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRawMaterialPrice>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRawMaterialPrice>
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
