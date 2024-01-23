import { WithChildren } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { initialValueBrand, ValueBrand } from '@/app/core/master-data/_models'
import { createContext, FC, useContext, useState } from 'react'
import {
  FilterAttendanceReport,
  initialFilterAttendanceReportDaily
} from './_models'

type DailyQueryRequestContextProps = {
  state: BaseRequest<FilterAttendanceReport>
  updateDailyState: (updates: Partial<BaseRequest<FilterAttendanceReport>>) => void
  stateBrand: ValueBrand
  updateStateBrand: (updates: Partial<ValueBrand>) => void
}

const initialDailyQueryRequest = {
  state: initialFilterAttendanceReportDaily,
  updateDailyState: () => {},
  stateBrand: initialValueBrand,
  updateStateBrand: () => {},
}
const DailyQueryRequestContext =
  createContext<DailyQueryRequestContextProps>(initialDailyQueryRequest)

const DailyQueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterAttendanceReport>>(
    initialDailyQueryRequest.state
  )

  const updateDailyState = (updates: Partial<BaseRequest<FilterAttendanceReport>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterAttendanceReport>

    setState(updatedState)
  }
  const [stateBrand, setStateBrand] = useState<ValueBrand>(initialDailyQueryRequest.stateBrand)

  const updateStateBrand = (updates: Partial<ValueBrand>) => {
    const updatedStateBrand = {...stateBrand, ...updates} as ValueBrand

    setStateBrand(updatedStateBrand)
  }

  return (
    <DailyQueryRequestContext.Provider value={{state, updateDailyState, stateBrand, updateStateBrand}}>
      {children}
    </DailyQueryRequestContext.Provider>
  )
}

const useDailyQueryRequest = () => useContext(DailyQueryRequestContext)
export { DailyQueryRequestProvider, useDailyQueryRequest }

