import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterProduct, initialFilter, initialFilterProductByVariant} from './_models'
import {ProductTreatmentRequest} from '../../order/core/_models'

type ProductQueryRequestContextProps = {
  state: ProductTreatmentRequest
  updateState: (updates: Partial<ProductTreatmentRequest>) => void
  keyword: string
  setKeyword: (keyword: string) => void
}

const initialQueryRequest = {
  state: initialFilterProductByVariant,
  updateState: () => {},
  keyword: '',
  setKeyword: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<ProductTreatmentRequest>(initialQueryRequest.state)
  const [keyword, setKeyword] = useState<string>('')

  const updateState = (updates: Partial<ProductTreatmentRequest>) => {
    const updatedState = {...state, ...updates} as ProductTreatmentRequest
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState, keyword, setKeyword}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export {QueryRequestProvider, useQueryRequest}
