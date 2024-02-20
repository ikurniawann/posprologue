import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

export type FilterAttendanceReport = {
  set_months?: boolean
  months?: number[]
  set_years?: boolean
  years?: number[]
  set_employee_id?: boolean
  employee_id?: string[]
  brand_name?: string[]
  set_sub_brand?: boolean
  sub_brand_name?: string[]
  set_outlet?: boolean
  outlet_name?: string[]
  set_date_range?: boolean,
  date_range_from?: any,
  date_range_to?: any
}

export const initialFilterAttendanceReportMonthly: BaseRequest<FilterAttendanceReport> = {
  filter: {
    set_months: true,
    months: [],
    set_years: true,
    years: [],
    set_employee_id: false,
    employee_id: [],
    brand_name: [],
    set_sub_brand: false,
    sub_brand_name: [],
    set_outlet: false,
    outlet_name: [],
    set_date_range: false,
    date_range_from: moment().local().format('yyyy-MM-DD[T]00:00:00[Z]'),
    date_range_to: moment().local().format('yyyy-MM-DD[T]23:59:59.999999999')+'Z'
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export const initialFilterAttendanceReportDaily: BaseRequest<FilterAttendanceReport> = {
  filter: {
    set_months: true,
    months: [],
    set_years: true,
    years: [],
    set_employee_id: false,
    employee_id: [],
    brand_name: [],
    set_sub_brand: false,
    sub_brand_name: [],
    set_outlet: false,
    outlet_name: [],
    set_date_range: false,
    date_range_from: moment().local().format('yyyy-MM-DD[T]00:00:00[Z]'),
    date_range_to: moment().local().format('yyyy-MM-DD[T]23:59:59.999999999')+'Z'
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export type AttendanceReport = {
  employee_id?: string
  date?: string
  fullname?: string
  check_in_time?: Date
  check_out_time?: Date
  total_hour_monthly?: string
  brand_id?: string
  brand_name?: string
  sub_brand_id?: string
  sub_brand_name?: string
  outlet_id?: string
  outlet_name?: string
  job_id?: string
  job_title?: string
  level?: string
  month?: string
  year?: string
}

export type AttendanceReportResponse = BaseResponse<Array<AttendanceReport>>
