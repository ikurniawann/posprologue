import {FC, useState, createContext, useContext} from 'react'
import {WithChildren} from '../../../../_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {FilterKpiEmployee, initialFilter} from './_models'
import moment from 'moment'
import {initialFilter as initialFilterKpiEmployee} from '@/app/modules/kpi-home/core/_models'

const optionsMonth: any[] = [
  {value: 1, label: 'Januari'},
  {value: 2, label: 'Februari'},
  {value: 3, label: 'Maret'},
  {value: 4, label: 'April'},
  {value: 5, label: 'Mei'},
  {value: 6, label: 'Juni'},
  {value: 7, label: 'Juli'},
  {value: 8, label: 'Agustus'},
  {value: 9, label: 'September'},
  {value: 10, label: 'Oktober'},
  {value: 11, label: 'November'},
  {value: 12, label: 'Desember'},
]

type ProductQueryRequestContextProps = {
  state: FilterKpiEmployee
  filterValue: FilterKpiEmployee
  updateState: (updates: Partial<FilterKpiEmployee>) => void
  setFilterValue: React.Dispatch<React.SetStateAction<FilterKpiEmployee>>
}

const currentMonth = moment().get('month') + 1
const initialMonth = optionsMonth.find((x) => x.value === currentMonth)

const initialFilterEmployee: typeof initialFilterKpiEmployee = {
  ...initialFilterKpiEmployee,
  month: [initialMonth],
  year: {label: moment().get('year')?.toString(), value: moment().get('year')?.toString()},
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
  filterValue: initialFilterEmployee,
  setFilterValue: () => {},
}

const QueryRequestContext = createContext<ProductQueryRequestContextProps>(initialQueryRequest)

const QueryRequestProvider: FC<WithChildren> = ({children}) => {
  const [state, setState] = useState<FilterKpiEmployee>(initialQueryRequest.state)
  const [filterValue, setFilterValue] = useState<FilterKpiEmployee>(initialFilterEmployee)

  const updateState = (updates: Partial<FilterKpiEmployee>) => {
    const updatedState = {...state, ...updates} as FilterKpiEmployee
    setState(updatedState)
  }

  return (
    <QueryRequestContext.Provider value={{state, updateState, filterValue, setFilterValue}}>
      {children}
    </QueryRequestContext.Provider>
  )
}

const useQueryRequest = () => useContext(QueryRequestContext)
export {QueryRequestProvider, useQueryRequest}
