import { WithChildren } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useState } from 'react'
import { FilterAssistanceTherapist, initialFilterAssistanceTherapist } from './_models'

type QueryRequestContextProps = {
  state: BaseRequest<FilterAssistanceTherapist>
  updateState: (updates: Partial<BaseRequest<FilterAssistanceTherapist>>) => void
}

const initialQueryRequest = {
  state: initialFilterAssistanceTherapist,
  updateState: () => {},
}

const QueryRequestContext = createContext<QueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterAssistanceTherapist>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterAssistanceTherapist>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterAssistanceTherapist>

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

