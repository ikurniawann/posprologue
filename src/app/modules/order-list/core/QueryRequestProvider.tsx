import {FC, useState, createContext, useContext} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterBookingOrder, initialFilter} from './_models'

type BookingOrderQueryRequestContextProps = {
  state: BaseRequest<FilterBookingOrder>
  updateState: (updates: Partial<BaseRequest<FilterBookingOrder>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<BookingOrderQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterBookingOrder>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterBookingOrder>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterBookingOrder>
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
