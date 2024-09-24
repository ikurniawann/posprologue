import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment'

export type TransactionSummary = {
  transaction?: Transaction
  payment_channel?: PaymentChannel
  category?: Category
}

export type Transaction = {
  total_quantity?: number
  gross_revenue?: number
  cogs?: number
  gross_profit?: number
  total_product_discount?: number
  subtotal?: number
  tax?: number
  service_charge?: number
  discount_transaction?: number
  revenue_exclude_tax_services?: number
  rounding?: number
  grandtotal?: number
  total_transaction?: number
}

export type Category = {
  summary?: CategorySummary
  list?: CategoryList[]
}

export type CategoryList = {
  summary?: Summary
  category_name?: string
  transaction_date?: Date
  transaction_type?: string
}

export type Summary = {
  total_qty?: number
  total_product?: number
  total_discount?: number
  total_modifier?: number
  total_total_cogs?: number
  total_gross_sales?: number
  total_gross_profit?: number
}

export type CategorySummary = {
  total_qty?: number
  total_gross_sales?: number
  total_discount?: number
  total_product?: number
  total_modifier?: number
  total_total_cogs?: number
  total_gross_profit?: number
}

export type PaymentChannel = {
  list?: PaymentChannelList[]
  summary?: PaymentChannelSummary
}

export type PaymentChannelList = {
  payment_channel?: string
  payment_method?: string
  total_transaction?: number
  total_amount?: number
}

export type PaymentChannelSummary = {
  total_transaction?: number
  total_amount?: number
}

// filter
export type TransactionSummaryFilter = {
  outlet_id?: string
  set_status_transaction?: boolean
  status_transaction?: Array<string>
  set_date?: boolean
  date_from?: string
  date_to?: string
}

// response
export type TransactionSummaryResponse = BaseResponse<TransactionSummary>

export const FORMAT_DATE_ONLY = 'yyyy-MM-DD'

export const initialFilterTransactionSummary: TransactionSummaryFilter = {
  outlet_id: '',
  set_status_transaction: true,
  status_transaction: ['Completed'],
  set_date: true,
  date_from: moment().format(FORMAT_DATE_ONLY),
  date_to: moment().format(FORMAT_DATE_ONLY),
}
