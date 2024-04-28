import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterProductionRawMaterialInHouse, initialFilter} from './_models'

type ProductionRawMaterialInHouseQueryRequestContextProps = {
  state: BaseRequest<FilterProductionRawMaterialInHouse>
  updateState: (updates: Partial<BaseRequest<FilterProductionRawMaterialInHouse>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext =
  createContext<ProductionRawMaterialInHouseQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterProductionRawMaterialInHouse>>(
    initialQueryRequest.state
  )

  const updateState = (updates: Partial<BaseRequest<FilterProductionRawMaterialInHouse>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterProductionRawMaterialInHouse>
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
