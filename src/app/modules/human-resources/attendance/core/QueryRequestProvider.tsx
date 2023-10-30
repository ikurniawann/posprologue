import {WithChildren} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {createContext, FC, useContext, useState} from 'react'
import {FilterAttendanceReport, initialFilterAttendanceReportDaily, initialFilterAttendanceReportMonthly} from './_models'

type MonthlyQueryRequestContextProps = {
  state: BaseRequest<FilterAttendanceReport>
  updateState: (updates: Partial<BaseRequest<FilterAttendanceReport>>) => void
}
type DailyQueryRequestContextProps = {
  state: BaseRequest<FilterAttendanceReport>
  updateState: (updates: Partial<BaseRequest<FilterAttendanceReport>>) => void
}

const initialMonthlyQueryRequest = {
  state: initialFilterAttendanceReportMonthly,
  updateState: () => {},
}

const initialDailyQueryRequest = {
  state: initialFilterAttendanceReportDaily,
  updateState: () => {},
}

const MonthlyQueryRequestContext = createContext<MonthlyQueryRequestContextProps>(
  initialMonthlyQueryRequest
)
const DailyQueryRequestContext =
  createContext<DailyQueryRequestContextProps>(initialDailyQueryRequest)

const MonthlyQueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterAttendanceReport>>(
    initialMonthlyQueryRequest.state
  )

  const updateState = (updates: Partial<BaseRequest<FilterAttendanceReport>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterAttendanceReport>

    setState(updatedState)
  }

  return (
    <MonthlyQueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </MonthlyQueryRequestContext.Provider>
  )
}

const DailyQueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterAttendanceReport>>(
    initialDailyQueryRequest.state
  )

  const updateState = (updates: Partial<BaseRequest<FilterAttendanceReport>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterAttendanceReport>

    setState(updatedState)
  }

  return (
    <DailyQueryRequestContext.Provider value={{state, updateState}}>
      {children}
    </DailyQueryRequestContext.Provider>
  )
}

const useMonthlyQueryRequest = () => useContext(MonthlyQueryRequestContext)
const useDailyQueryRequest = () => useContext(DailyQueryRequestContext)
export {
  MonthlyQueryRequestProvider,
  DailyQueryRequestProvider,
  useMonthlyQueryRequest,
  useDailyQueryRequest,
}
