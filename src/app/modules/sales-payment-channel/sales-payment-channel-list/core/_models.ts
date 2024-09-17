import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

export type ReportByPaymentChannel = {
  summary?: SummaryReportByPaymentChannel
  list?: ListReportByPaymentChannel[]
}

export type ListReportByPaymentChannel = {
  view_by?: ReportByPaymentChannelViewBy
  date?: string
  cash_grandtotal?: number
  qris_grandtotal?: number
  chargeinroom_grandtotal?: number
  edc_grandtotal?: number
  redeemvoucher_grandtotal?: number
  complimentaryvoucher_grandtotal?: number
}

export type SummaryReportByPaymentChannel = {
  all_grandtotal?: number
  cash_grandtotal?: number
  percentage_cash?: string
  qris_grandtotal?: number
  percentage_qris?: string
  chargeinroom_grandtotal?: number
  percentage_chargeinroom?: string
  edc_grandtotal?: number
  percentage_edc?: string
  redeemvoucher_grandtotal?: number
  percentage_redeemvoucher?: string
  complimentaryvoucher_grandtotal?: number
  percentage_complimentaryvoucher?: string
}

export type ReportByPaymentChannelViewBy = {
  city_id?: string
  city_name?: string
  outlet_area?: string
  outlet_guid?: string
  outlet_name?: string
  region_id?: string
  region_name?: string
  brand_name?: string
  brand_guid?: string
  sub_brand_guid?: string
  sub_brand_name?: string
  area?: string
}

export type FilterReportByPaymentChannel = {
  set_sub_brand_id?: boolean
  sub_brand_id?: any[]
  set_brand_id?: boolean
  brand_id?: any[]
  set_area?: boolean
  area?: any[]
  set_region_id?: boolean
  region_id?: any[]
  set_city_id?: boolean
  city_id?: any[]
  set_outlet_id?: boolean
  outlet_id?: any[]
  start_date?: string
  end_date?: string
  view_by?: string
}

export const initialFilterReportByPaymentChannel: FilterReportByPaymentChannel = {
  set_sub_brand_id: false,
  sub_brand_id: [],
  set_brand_id: false,
  brand_id: [],
  set_area: false,
  area: [],
  set_region_id: false,
  region_id: [],
  set_city_id: false,
  city_id: [],
  set_outlet_id: false,
  outlet_id: [],
  start_date: moment().local().startOf('month').format('yyyy-MM-DD'),
  end_date: moment().local().format('yyyy-MM-DD'),
  view_by: 'outlet', // outlet, brand, subbrand, area, region, city
}

export type ReportByPaymentChannelQueryResponse = BaseResponse<ReportByPaymentChannel>
