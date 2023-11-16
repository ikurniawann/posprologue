import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterProductTreatment, ProductTreatmentRequest} from '../../order/core/_models'
import {initialFilterProductByVariant} from '../../product-price/core/_models'
import {FilterPurchaseOrder, initialFilterPurchaseOrder} from './_models'

type PurchaseOrderQueryRequestContextProps = {
  state: BaseRequest<FilterPurchaseOrder>
  updateState: (updates: Partial<ProductTreatmentRequest>) => void
  keyword: string
  setKeyword: (keyword: string) => void
  filterValue: FilterProductTreatment
  setFilterValue: (value: FilterProductTreatment) => void
}

const initialQueryRequest = {
  state: initialFilterPurchaseOrder,
  updateState: () => {},
  keyword: '',
  setKeyword: () => {},
  filterValue: initialFilterProductByVariant.filter!,
  setFilterValue: () => {},
}

const QueryRequestContext =
  createContext<PurchaseOrderQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<ProductTreatmentRequest>(initialQueryRequest.state)
  const [keyword, setKeyword] = useState<string>('')
  const [filterValue, setFilterValue] = useState<FilterProductTreatment>(
    initialFilterProductByVariant.filter!
  )

  const updateState = (updates: Partial<ProductTreatmentRequest>) => {
    const updatedState = {...state, ...updates} as ProductTreatmentRequest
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
