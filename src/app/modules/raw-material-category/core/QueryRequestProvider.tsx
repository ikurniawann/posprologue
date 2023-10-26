import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterRawMaterialCategory, initialFilter} from './_models'

type RawMaterialQueryRequestContextProps = {
  state: BaseRequest<FilterRawMaterialCategory>
  updateState: (updates: Partial<BaseRequest<FilterRawMaterialCategory>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<RawMaterialQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterRawMaterialCategory>>(
    initialQueryRequest.state
  )

  const updateState = (updates: Partial<BaseRequest<FilterRawMaterialCategory>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterRawMaterialCategory>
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
