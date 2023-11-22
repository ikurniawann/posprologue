import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {initialFilterProductByVariant} from '../../product-price/core/_models'
import {FilterReceivePo, initialFilterReceivePurchaseOrder} from './_models'

type PurchaseOrderQueryRequestContextProps = {
  state: BaseRequest<FilterReceivePo>
  updateState: (updates: Partial<BaseRequest<FilterReceivePo>>) => void
  keyword: string
  setKeyword: (keyword: string) => void
  filterValue: FilterReceivePo
  setFilterValue: (value: FilterReceivePo) => void
}

const initialQueryRequest = {
  state: initialFilterReceivePurchaseOrder,
  updateState: () => {},
  keyword: '',
  setKeyword: () => {},
  filterValue: initialFilterReceivePurchaseOrder.filter!,
  setFilterValue: () => {},
}

const QueryRequestContext =
  createContext<PurchaseOrderQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterReceivePo>>(initialQueryRequest.state)
  const [keyword, setKeyword] = useState<string>('')
  const [filterValue, setFilterValue] = useState<FilterReceivePo>(
    initialFilterProductByVariant.filter!
  )

  const updateState = (updates: Partial<BaseRequest<FilterReceivePo>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterReceivePo>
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
