import { WithChildren } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { createContext, FC, useContext, useState } from 'react'
import { FilterTableOutlet, initialFilterTableOutlet } from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterTableOutlet>
  updateState: (updates: Partial<BaseRequest<FilterTableOutlet>>) => void
}

const initialQueryRequest = {
  state: initialFilterTableOutlet,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  // const {id} = useParams()
  // console.log('id request', id)
  const [state, setState] = useState<BaseRequest<FilterTableOutlet>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterTableOutlet>>) => {
    const updatedState = {...state, ...updates,} as BaseRequest<FilterTableOutlet>

    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider
      value={{state, updateState}}
    >
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export { QueryRequestProvider, useQueryRequest }

