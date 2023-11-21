import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useState} from 'react'
import {initialFilterProductByVariant} from '../../product-price/core/_models'
import {FilterPoApproval, initialFilterPoApproval} from './_models'

type PurchaseOrderQueryRequestContextProps = {
  state: BaseRequest<FilterPoApproval>
  updateState: (updates: Partial<BaseRequest<FilterPoApproval>>) => void
  keyword: string
  setKeyword: (keyword: string) => void
  filterValue: FilterPoApproval
  setFilterValue: (value: FilterPoApproval) => void
}

const initialQueryRequest = {
  state: initialFilterPoApproval,
  updateState: () => {},
  keyword: '',
  setKeyword: () => {},
  filterValue: initialFilterPoApproval.filter!,
  setFilterValue: () => {},
}

const QueryRequestContext =
  createContext<PurchaseOrderQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterPoApproval>>(initialQueryRequest.state)
  const [keyword, setKeyword] = useState<string>('')
  const [filterValue, setFilterValue] = useState<FilterPoApproval>(
    initialFilterProductByVariant.filter!
  )

  const updateState = (updates: Partial<BaseRequest<FilterPoApproval>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterPoApproval>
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
