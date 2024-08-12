import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterInHouseRawMaterial, initialFilter} from './_models'

type ProductionRawMaterialInHouseQueryRequestContextProps = {
  state: BaseRequest<FilterInHouseRawMaterial>
  updateState: (updates: Partial<BaseRequest<FilterInHouseRawMaterial>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext =
  createContext<ProductionRawMaterialInHouseQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterInHouseRawMaterial>>(
    initialQueryRequest.state
  )

  const updateState = (updates: Partial<BaseRequest<FilterInHouseRawMaterial>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterInHouseRawMaterial>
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
