import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment'

export type FilteReportBillingClient = {
  param_set_years?: boolean
  param_years?: number[]
}

export const initialFilterReportBillingClient: FilteReportBillingClient = {
  param_set_years: false,
  param_years: [moment().year()]
}

export type ReportBillingClientResponseData = {
  year?: string
  list?: ReportBillingClientData[]
}

export type ReportBillingClientData = {
  guid?: string
  year?: number
  month?: number
  amount: number
  status?: string
  payment?: number
  discount?: number
  due_date?: string
  end_date?: string
  subtotal?: number
  created_at?: string
  created_by?: string
  grandtotal?: number
  start_date?: string
  updated_at?: string
  updated_by?: string
  billing_date?: string
  payment_date?: string
  total_outlet?: string
  billing_number?: string
  total_outlet_active?: number
  outlet?: ListOutletData[]
}

export type ListOutletData = {
  outlet_guid?: string
  outlet_name?: string
  sum_grandtotal?: number
  count_transaction?: number
}

export type ReportBillingClientResponse = BaseResponse<ReportBillingClientResponseData>
