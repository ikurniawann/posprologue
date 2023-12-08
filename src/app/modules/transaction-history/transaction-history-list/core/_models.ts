import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export interface FilterTransactionHistory {
  set_transaction_guid?: boolean
  param_transaction_guid?: string
  set_transaction_number?: boolean
  param_transaction_number?: string
  set_customer_guid?: boolean
  param_customer_guid?: string
  set_customer_name?: boolean
  param_customer_name?: string
  set_outlet_guid?: boolean
  param_outlet_guid?: string
  set_outlet_area?: boolean
  param_outlet_area?: string
  set_sub_brand_guid?: boolean
  param_sub_brand_guid?: string
  set_sub_brand_name?: boolean
  param_sub_brand_name?: string
  set_brand_guid?: boolean
  param_brand_guid?: string
  set_brand_name?: boolean
  param_brand_name?: string
  set_start_transaction_date?: boolean
  param_start_transaction_date?: string | null
  set_end_transaction_date?: boolean
  param_end_transaction_date?: string | null
  set_start_payment_date?: boolean
  param_start_payment_date?: string | null
  set_end_payment_date?: boolean
  param_end_payment_date?: string | null
  set_status?: boolean
  param_status?: string[]
}

export interface TransactionHistory {
  guid?: string
  outlet?: Outlet
  remarks?: string
  rounding?: number
  total_qty?: number
  created_at?: Date
  created_by?: string
  grandtotal?: number
  total_cogs?: number
  updated_at?: null
  updated_by?: null
  outstanding?: number
  booking_data?: BookingData
  custom_field?: CustomField
  reference_id?: string
  total_amount?: number
  customer_guid?: string
  customer_name?: string
  total_discount?: number
  total_subtotal?: number
  transaction_type?: string
  total_gross_sales?: number
  total_service_fee?: number
  status_transaction?: string
  total_gross_profit?: number
  transaction_number?: string
  additional_amount_tax?: number
  total_product_discount?: number
  total_transaction_item?: number
  additional_amount_service?: number
  revenue_exlcude_tax_service?: number
}

export interface BookingData {
  type_order?: string
  type_facility?: string
  therapist_name?: string
}

export interface CustomField {
  payment_method_id?: string
  payment_channel_id?: string
}

export interface Outlet {
  brand_guid?: string
  brand_name?: string
  group_guid?: null
  group_name?: null
  outlet_area?: string
  outlet_guid?: string
  outlet_name?: string
  outlet_address?: null
  sub_brand_guid?: string
  sub_brand_name?: string
}

export type TransactionHistoryQueryResponse = BaseResponse<Array<TransactionHistory>>

export const initialFilter: BaseRequest<FilterTransactionHistory> = {
  filter: {
    set_transaction_guid: false,
    param_transaction_guid: '',
    set_transaction_number: false,
    param_transaction_number: '',
    set_customer_guid: false,
    param_customer_guid: '',
    set_customer_name: false,
    param_customer_name: '',
    set_outlet_guid: false,
    param_outlet_guid: '',
    set_outlet_area: false,
    param_outlet_area: '',
    set_sub_brand_guid: false,
    param_sub_brand_guid: '',
    set_sub_brand_name: false,
    param_sub_brand_name: '',
    set_brand_guid: false,
    param_brand_guid: '',
    set_brand_name: false,
    param_brand_name: '',
    set_start_transaction_date: false,
    param_start_transaction_date: null,
    set_end_transaction_date: false,
    param_end_transaction_date: null,
    set_start_payment_date: false,
    param_start_payment_date: null,
    set_end_payment_date: false,
    param_end_payment_date: null,
    set_status: false,
    param_status: [],
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
