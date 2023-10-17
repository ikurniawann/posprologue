import { WithChildren } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useState } from 'react'
import { FilterOutlet, initialFilterOutlet } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterOutlet>
  updateState: (updates: Partial<BaseRequest<FilterOutlet>>) => void
}

const initialQueryRequest = {
  state: initialFilterOutlet,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterOutlet>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterOutlet>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterOutlet>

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

