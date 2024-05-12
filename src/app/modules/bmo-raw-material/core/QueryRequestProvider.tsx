import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterBmoRawMaterial, initialFilter} from './_models'

type BmoRawMaterialQueryRequestContextProps = {
  state: BaseRequest<FilterBmoRawMaterial>
  updateState: (updates: Partial<BaseRequest<FilterBmoRawMaterial>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext =
  createContext<BmoRawMaterialQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterBmoRawMaterial>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterBmoRawMaterial>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterBmoRawMaterial>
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
