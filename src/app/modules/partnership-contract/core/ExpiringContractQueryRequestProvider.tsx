import { WithChildren } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useState } from 'react'
import { FilterOutletContract, initialFilterOutletExpiringContract } from './_models'

type ExpiringContractQueryRequestContextProps = {
  state: BaseRequest<FilterOutletContract>
  updateState: (updates: Partial<BaseRequest<FilterOutletContract>>) => void
}

const initialQueryRequest = {
  state: initialFilterOutletExpiringContract,
  updateState: () => {},
}

const ExpiringContractQueryRequestContext = createContext<ExpiringContractQueryRequestContextProps>(initialQueryRequest)

const ExpiringContractQueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterOutletContract>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterOutletContract>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterOutletContract>

    console.log(updatedState)
  
    setState(updatedState)
  }

  return (
    <ExpiringContractQueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </ExpiringContractQueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(ExpiringContractQueryRequestContext)
export { ExpiringContractQueryRequestProvider, useQueryRequest }

