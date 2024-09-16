import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { FilterInitialStockRawMaterial, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterInitialStockRawMaterial>
  updateState: (updates: Partial<BaseRequest<FilterInitialStockRawMaterial>>) => void
  keyword: string
  setKeyword: (keyword: string) => void
  filterValue: FilterInitialStockRawMaterial
  setFilterValue: (value: FilterInitialStockRawMaterial) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
  keyword: '',
  setKeyword: () => {},
  filterValue: initialFilter.filter!,
  setFilterValue: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterInitialStockRawMaterial>>(initialQueryRequest.state)
  const [keyword, setKeyword] = useState<string>('')
  const [filterValue, setFilterValue] = useState<FilterInitialStockRawMaterial>(
    initialFilter.filter!
  )

  const updateState = (updates: Partial<BaseRequest<FilterInitialStockRawMaterial>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterInitialStockRawMaterial>
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider
      value={{
        state,
        updateState,
        keyword,
        setKeyword,

        filterValue,
        setFilterValue,
      }}
    >
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export {QueryRequestProvider, useQueryRequest}
