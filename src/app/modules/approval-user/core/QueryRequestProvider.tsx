import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterApprovalLogUser, initialFilterApprovalLogUser} from './_models'

type ApprovalLogUserQueryRequestContextProps = {
  state: BaseRequest<FilterApprovalLogUser>
  updateState: (updates: Partial<BaseRequest<FilterApprovalLogUser>>) => void
}

const initialQueryRequest = {
  state: initialFilterApprovalLogUser,
  updateState: () => {},
}

const QueryRequestContext = createContext<ApprovalLogUserQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterApprovalLogUser>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterApprovalLogUser>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterApprovalLogUser>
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
