import {FC, useState, createContext, useContext} from 'react'
import {
  WithChildren,
} from '../../../../../_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterReportByProduct, initialFilterReportByProduct } from './_models'

type ReportByProductQueryRequestContextProps = {
  state: FilterReportByProduct
  updateState: (updates: Partial<FilterReportByProduct>) => void
}

const initialQueryRequest = {
  state: initialFilterReportByProduct,
  updateState: () => {},
}

const QueryRequestContext = createContext<ReportByProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterReportByProduct>(initialQueryRequest.state)

  const updateState = (updates: Partial<FilterReportByProduct>) => {
    const updatedState = {...state, ...updates} as FilterReportByProduct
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