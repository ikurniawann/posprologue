import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {initialValueBrand, ValueBrand} from '@/app/core/master-data/_models'
import {createContext, FC, useContext, useState} from 'react'
import {FilterOutlet, initialFilterOutlet} from './_models'
import {initialValueProvince, ValueProvince} from '@/app/core/commons/province/_models'

type ProductQueryRequestContextProps = {
  state: BaseRequest<FilterOutlet>
  updateState: (updates: Partial<BaseRequest<FilterOutlet>>) => void
  stateBrand: ValueBrand
  updateStateBrand: (updates: Partial<ValueBrand>) => void
  stateProvince: ValueProvince
  updateStateProvince: (updates: Partial<ValueProvince>) => void
}

const initialQueryRequest = {
  state: initialFilterOutlet,
  updateState: () => {},
  stateBrand: initialValueBrand,
  updateStateBrand: () => {},
  stateProvince: initialValueProvince,
  updateStateProvince: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterOutlet>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterOutlet>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterOutlet>

    setState(updatedState)
  }

  const [stateBrand, setStateBrand] = useState<ValueBrand>(initialQueryRequest.stateBrand)

  const updateStateBrand = (updates: Partial<ValueBrand>) => {
    const updatedStateBrand = {...stateBrand, ...updates} as ValueBrand

    setStateBrand(updatedStateBrand)
  }

  const [stateProvince, setStateProvince] = useState<ValueProvince>(initialQueryRequest.stateBrand)

  const updateStateProvince = (updates: Partial<ValueProvince>) => {
    const updatedStateProvince = {...stateProvince, ...updates} as ValueProvince

    setStateProvince(updatedStateProvince)
  }

  return (
    <QueryRequestContext.Provider
      value={{state, updateState, stateBrand, updateStateBrand, stateProvince, updateStateProvince}}
    >
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export {QueryRequestProvider, useQueryRequest}
