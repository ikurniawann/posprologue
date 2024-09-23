import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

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
  set_is_closed?: boolean
  is_closed?: boolean
}

export interface TransactionHistory {
  guid?: string
  outlet?: Outlet
  remarks?: string
  rounding?: number
  total_qty?: number
  created_at?: Date
  created_by?: CreatedBy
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
  is_closed_shift?: boolean
  payment?: Payment[]
}

export interface BookingData {
  type_order?: string
  type_facility?: string
  therapist_name?: string
}

export interface CreatedBy {
  guid?: string
  name?: string
}

export interface Payment {
  payment_method_guid?: string
  payment_method_name?: string
  payment_channel_guid?: string
  payment_channel_name?: string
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

export interface TransactionDetail {
  guid?: string
  transaction_number?: string
  outlet?: Outlet
  customer?: Customer
  transaction_type?: string
  total_qty?: number
  total_gross_sales?: number
  total_cogs?: number
  total_gross_profit?: number
  total_product_discount?: number
  total_subtotal?: number
  total_discount?: number
  revenue_exlcude_tax_service?: number
  additional_amount_tax?: number
  additional_amount_service?: number
  rounding?: number
  grandtotal?: number
  total_service_fee?: number
  total_amount?: number
  outstanding?: number
  status_transaction?: string
  remarks?: string
  reference_id?: string
  custom_field?: CustomField
  booking_order?: BookingOrder
  transaction_item?: TransactionItem[]
  transaction_discount?: null
  transaction_payment?: TransactionPayment[]
  created_at?: string
  created_by?: CreatedBy
  updated_at?: null
  updated_by?: null
  employee?: Employee
}

export interface BookingOrder {
  booking_guid?: string
  booking_order_number?: string
  therapist_guid?: string
  therapist_name?: string
  type_order?: string
  type_facility?: string
  room_number?: number
  booking_date?: Date
  start_time?: Date
  end_time?: Date
  duration?: number
  notes?: string
}

export interface CreatedBy {
  guid?: string
  name?: string
}

export interface CustomField {
  payment_method_id?: string
  payment_channel_id?: string
}

export interface Customer {
  customer_guid?: string
  customer_name?: string
  customer_phone?: string
  customer_gender?: string
}

export interface Outlet {
  outlet_guid?: string
  outlet_name?: string
  outlet_address?: null
  outlet_area?: string
  sub_brand_guid?: string
  sub_brand_name?: string
  brand_guid?: string
  brand_name?: string
  group_guid?: null
  group_name?: null
}

export interface TransactionItem {
  guid?: string
  product_guid?: string
  product_name?: string
  product_thumbnail?: string
  varian_guid?: string
  varian_sku?: string
  varian_name?: string
  qty?: number
  hpp?: number
  price?: number
  gross_sales?: number
  discount?: number
  sell_price?: number
  subtotal?: number
  total_discount?: number
  total_cogs?: number
  gross_profit?: number
  remarks?: string
  modifier?: ItemModifier[]
}

export type ItemModifier = {
  guid?: string
  modifier_guid?: string
  modifier_name?: string
  modifier_detail_guid?: string
  modifier_detail?: string
  qty?: number
  hpp?: number
  price?: number
  sell_price?: number
  subtotal?: number
}

export interface TransactionPayment {
  guid?: string
  payment_method_guid?: string
  payment_method_name?: string
  payment_channel_guid?: string
  payment_channel_name?: string
  service_fee?: number
  amount?: number
  remarks?: string
  payment_at?: Date
}

type Employee = {
  employee_guid?: string
  employee_name?: string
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
    set_start_transaction_date: true,
    param_start_transaction_date: moment().startOf('month').format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
    set_end_transaction_date: true,
    param_end_transaction_date: moment().endOf('month').format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
    set_start_payment_date: false,
    param_start_payment_date: null,
    set_end_payment_date: false,
    param_end_payment_date: null,
    set_status: false,
    param_status: [],
    set_is_closed: false,
    is_closed: false,
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
