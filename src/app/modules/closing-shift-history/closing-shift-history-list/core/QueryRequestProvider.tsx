import { WithChildren } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useState } from 'react'
import { FilterClosingShiftHistory, initialFilter } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterClosingShiftHistory>
  updateState: (updates: Partial<BaseRequest<FilterClosingShiftHistory>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterClosingShiftHistory>>(
    initialQueryRequest.state
  )

  const updateState = (updates: Partial<BaseRequest<FilterClosingShiftHistory>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterClosingShiftHistory>
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export { QueryRequestProvider, useQueryRequest }

