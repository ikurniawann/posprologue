import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  FilterAttendanceReport,
  initialFilterAttendanceReportMonthly,
} from '@/app/modules/human-resources/attendance/core/_models'
import { FC, createContext, useContext, useState } from 'react'
import {
  WithChildren,
} from '../../../../../_metronic/helpers'

type QueryRequestContextProps = {
  state: BaseRequest<FilterAttendanceReport>
  updateState: (updates: Partial<BaseRequest<FilterAttendanceReport>>) => void
}

const initialQueryRequest = {
  state: initialFilterAttendanceReportMonthly,
  updateState: () => {},
}

const QueryRequestContext = createContext<QueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<BaseRequest<FilterAttendanceReport>>(initialQueryRequest.state)

  const updateState = (updates: Partial<BaseRequest<FilterAttendanceReport>>) => {
    const updatedState = {...state, ...updates} as BaseRequest<FilterAttendanceReport>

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

