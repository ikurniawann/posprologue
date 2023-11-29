import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterRating, initialFilterRating} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterRating>
  updateState: (updates: Partial<BaseRequest<FilterRating>>) => void
}

const initialQueryRequest = {
  state: initialFilterRating,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRating>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterRating>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRating>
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
