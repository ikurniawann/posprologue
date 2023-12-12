import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FC, createContext, useContext, useState} from 'react'
import {WithChildren} from '../../../../../_metronic/helpers'
import {IamAccessFilter, initialFilterIam} from './_models'

type QueryRequestContextProps = {
  state: BaseRequest<IamAccessFilter>
  updateState: (updates: Partial<BaseRequest<IamAccessFilter>>) => void
}

const initialQueryRequest = {
  state: initialFilterIam,
  updateState: () => {},
}

const QueryRequestContext = createContext<QueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<IamAccessFilter>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<IamAccessFilter>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<IamAccessFilter>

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
