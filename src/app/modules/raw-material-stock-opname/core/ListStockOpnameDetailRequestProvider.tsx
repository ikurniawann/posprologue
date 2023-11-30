import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterRawMaterialStockOpname, FilterRawMaterialStockOpnameDetail, initialFilter, initialFilterDetail} from './_models'

type ListStockOpnameDetailRequestContextProps = {
  state: BaseRequest<FilterRawMaterialStockOpnameDetail>
  updateState: (updates: Partial<BaseRequest<FilterRawMaterialStockOpnameDetail>>) => void
}

const initialQueryRequest = {
  state: initialFilterDetail,
  updateState: () => {},
}

const QueryRequestContext = createContext<ListStockOpnameDetailRequestContextProps>(initialQueryRequest)

const ListStockOpnameDetailRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRawMaterialStockOpnameDetail>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRawMaterialStockOpnameDetail>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRawMaterialStockOpnameDetail>
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useStockOpnameDetailRequest = () => useContext(QueryRequestContext)
export {ListStockOpnameDetailRequestProvider, useStockOpnameDetailRequest}
