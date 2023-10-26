import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterRawMaterial, initialFilter} from './_models'

type RawMaterialQueryRequestContextProps = {
  state: BaseRequest<FilterRawMaterial>
  updateState: (updates: Partial<BaseRequest<FilterRawMaterial>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<RawMaterialQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRawMaterial>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRawMaterial>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRawMaterial>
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
