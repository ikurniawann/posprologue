import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useState} from 'react'
import {FilterTableGroup, initialFilterTableGroup} from './_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterTableGroup>
  updateState: (updates: Partial<BaseRequest<FilterTableGroup>>) => void
}

const initialQueryRequest = {
  state: initialFilterTableGroup,
  updateState: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  // const {id} = useParams()
  // console.log('id request', id)
  const [state, setState] = useState<BaseRequest<FilterTableGroup>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterTableGroup>>) => {
    const updatedState = {...state, ...updates,} as BaseRequest<FilterTableGroup>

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
export {QueryRequestProvider, useQueryRequest}
