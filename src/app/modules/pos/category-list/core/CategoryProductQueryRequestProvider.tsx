import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterProductCategory, initialFilter} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterProductCategory>
  updateState: (updates: Partial<BaseRequest<FilterProductCategory>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const CategoryProductQueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterProductCategory>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterProductCategory>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterProductCategory>
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export {CategoryProductQueryRequestProvider, useQueryRequest}
