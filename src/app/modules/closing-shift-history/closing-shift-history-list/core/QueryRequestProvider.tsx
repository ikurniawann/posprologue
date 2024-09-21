import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {
  FilterReportTransactionClosed,
  initialFilterClosed,
} from '@/app/modules/report-transaction/core/_models'
import {FilterShiftTransaction, initialFilterShiftTransaction} from './_models'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterShiftTransaction>
  updateState: (updates: Partial<BaseRequest<FilterShiftTransaction>>) => void
}

const initialQueryRequest = {
  state: initialFilterShiftTransaction,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterShiftTransaction>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterShiftTransaction>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterShiftTransaction>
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
