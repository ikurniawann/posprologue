import { WithChildren } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { initialValueBrand, ValueBrand } from '@/app/core/master-data/_models'
import { createContext, FC, useContext, useState } from 'react'
import {
  FilterAttendanceReport,
  initialFilterAttendanceReportMonthly
} from './_models'

type MonthlyQueryRequestContextProps = {
  state: BaseRequest<FilterAttendanceReport>
  updateState: (updates: Partial<BaseRequest<FilterAttendanceReport>>) => void
  stateBrand: ValueBrand
  updateStateBrand: (updates: Partial<ValueBrand>) => void
}

const initialMonthlyQueryRequest = {
  state: initialFilterAttendanceReportMonthly,
  updateState: () => {},
  stateBrand: initialValueBrand,
  updateStateBrand: () => {},
}

const MonthlyQueryRequestContext = createContext<MonthlyQueryRequestContextProps>(
  initialMonthlyQueryRequest
)

const MonthlyQueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterAttendanceReport>>(
    initialMonthlyQueryRequest.state
  )

  const updateState = (updates: Partial<BaseRequest<FilterAttendanceReport>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterAttendanceReport>

    setState(updatedState)
  }

  const [stateBrand, setStateBrand] = useState<ValueBrand>(initialMonthlyQueryRequest.stateBrand)

  const updateStateBrand = (updates: Partial<ValueBrand>) => {
    const updatedStateBrand = {...stateBrand, ...updates} as ValueBrand

    setStateBrand(updatedStateBrand)
  }

  return (
    <MonthlyQueryRequestContext.Provider value={{state, updateState, stateBrand, updateStateBrand}}>
      {children}
    </MonthlyQueryRequestContext.Provider>
  )
}

const useMonthlyQueryRequest = () => useContext(MonthlyQueryRequestContext)
export { MonthlyQueryRequestProvider, useMonthlyQueryRequest }

