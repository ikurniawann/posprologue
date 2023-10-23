import { WithChildren } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useState } from 'react'
import { FilterOutletContract, initialFilterOutletContract } from './_models'

type QueryRequestContextProps = {
  state: BaseRequest<FilterOutletContract>
  updateState: (updates: Partial<BaseRequest<FilterOutletContract>>) => void
}

const initialQueryRequest = {
  state: initialFilterOutletContract,
  updateState: () => {},
}

const QueryRequestContext = createContext<QueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterOutletContract>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterOutletContract>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterOutletContract>

    // console.log(updatedState)
  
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

