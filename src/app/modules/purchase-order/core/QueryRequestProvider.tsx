import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {initialFilterProductByVariant} from '../../product-price/core/_models'
import {FilterPurchaseOrder, initialFilterPurchaseOrder} from './_models'

type PurchaseOrderQueryRequestContextProps = {
  state: BaseRequest<FilterPurchaseOrder>
  updateState: (updates: Partial<BaseRequest<FilterPurchaseOrder>>) => void
  keyword: string
  setKeyword: (keyword: string) => void
  filterValue: FilterPurchaseOrder
  setFilterValue: (value: FilterPurchaseOrder) => void
}

const initialQueryRequest = {
  state: initialFilterPurchaseOrder,
  updateState: () => {},
  keyword: '',
  setKeyword: () => {},
  filterValue: initialFilterPurchaseOrder.filter!,
  setFilterValue: () => {},
}

const QueryRequestContext =
  createContext<PurchaseOrderQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterPurchaseOrder>>(initialQueryRequest.state)
  const [keyword, setKeyword] = useState<string>('')
  const [filterValue, setFilterValue] = useState<FilterPurchaseOrder>(
    initialFilterProductByVariant.filter!
  )

  const updateState = (updates: Partial<BaseRequest<FilterPurchaseOrder>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterPurchaseOrder>
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider
      value={{state, updateState, keyword, setKeyword, filterValue, setFilterValue}}
    >
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export {QueryRequestProvider, useQueryRequest}
