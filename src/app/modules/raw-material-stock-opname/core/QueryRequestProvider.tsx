import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterRawMaterialStockOpname, initialFilter} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterRawMaterialStockOpname>
  updateState: (updates: Partial<BaseRequest<FilterRawMaterialStockOpname>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRawMaterialStockOpname>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRawMaterialStockOpname>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRawMaterialStockOpname>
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
