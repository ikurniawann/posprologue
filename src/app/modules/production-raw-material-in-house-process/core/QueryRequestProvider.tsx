import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterProductionRawMaterialInHouseProcess, initialFilter} from './_models'

type ProductionRawMaterialInHouseProcessQueryRequestContextProps = {
  state: BaseRequest<FilterProductionRawMaterialInHouseProcess>
  updateState: (updates: Partial<BaseRequest<FilterProductionRawMaterialInHouseProcess>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext =
  createContext<ProductionRawMaterialInHouseProcessQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterProductionRawMaterialInHouseProcess>>(
    initialQueryRequest.state
  )

  const updateState = (
    updates: Partial<BaseRequest<FilterProductionRawMaterialInHouseProcess>>
  ) => {
    const updatedState = {
      ...state,
      ...updates,
    } as BaseRequest<FilterProductionRawMaterialInHouseProcess>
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
