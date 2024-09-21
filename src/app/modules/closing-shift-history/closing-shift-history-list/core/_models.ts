import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export interface FilterClosingShiftHistory {
  set_transaction_number?: boolean
  shift_guid?: string
  transaction_number?: string
  limit_data?: number
  offset_page?: number
}

export type FilterShiftTransaction = {
  set_shift_id?: boolean
  shift_id?: string
  set_outlet_id?: boolean
  outlet_id?: string
  set_employee_id?: boolean
  employee_id?: string
  set_employee_name?: boolean
  employee_name?: string
  set_date_transaction?: boolean
  start_date_transaction?: string
  end_date_transaction?: string
  set_is_shift_close?: boolean
  is_shift_close?: boolean
}

export interface ClosingShiftHistory {
  transaction_guid?: string
  employee?: Employee
  transaction_number?: string
  order_date?: Date
  type_order?: null
  type_facility?: null
  therapist?: Employee
  grandtotal?: number
  payment_method_name?: string
  payment_channel_name?: string
  status_transaction?: string
  status_close_shift?: boolean
}

export interface Employee {
  guid?: null | string
  name?: null | string
}

// Shift Transaction
export type ShiftTransaction = {
  guid?: string
  outlet?: Outlet
  is_sales_invoiced?: boolean
  is_shift_closed?: boolean
  start_date_transaction?: Date
  end_date_transaction?: null
  begining_balance_operational_cash?: number
  expected_closing_operational_cash?: number
  total_in_operational_cash?: number
  total_out_operational_cash?: number
  actual_ending_balance_operational_cash?: number
  variance_operational_cash?: number
  begining_balance_petty_cash?: number
  expected_closing_petty_cash?: number
  total_in_petty_cash?: number
  total_out_petty_cash?: number
  actual_ending_balance_petty_cash?: number
  variance_petty_cash?: number
  summary_payment_channel?: null
  summary_sales_type?: null
  total_transaction?: number
  total_item_qty?: number
  total_gross_sales?: number
  total_tax?: number
  total_service?: number
  total_revenue_exclude_tax_service?: number
  total_awaiting_payment_amount?: number
  total_awaiting_payment_transaction?: number
  total_awaiting_payment_item_qty?: number
  total_cancel_amount?: number
  total_cancel_transaction?: number
  total_cancel_item_qty?: number
  total_discount_product?: number
  total_discount_transaction?: number
  total_voucher_redeem?: number
  total_voucher_redeem_qty?: number
  total_rounding?: number
  total_grandtotal?: number
  remarks?: null
  created_at?: Date
  created_by?: CreatedBy
}

export type CreatedBy = {
  guid?: string
  name?: string
}

export type Outlet = {
  outlet_id?: string
  outlet_name?: string
  brand_id?: string
  brand_name?: string
  sub_brand_id?: string
  sub_brand_name?: string
  group_id?: string
  group_name?: string
}

export type ClosingShiftHistoryQueryResponse = BaseResponse<Array<ClosingShiftHistory>>
export type ShiftTransactionHistoryQueryResponse = BaseResponse<Array<ShiftTransaction>>

export const initialFilter: FilterClosingShiftHistory = {
  shift_guid: '',
  set_transaction_number: false,
  transaction_number: '',
  limit_data: 100,
  offset_page: 1,
}

export const initialFilterShiftTransaction: BaseRequest<FilterShiftTransaction> = {
  filter: {
    set_shift_id: false,
    shift_id: '',
    set_outlet_id: false,
    outlet_id: '',
    set_employee_id: false,
    employee_id: '',
    set_employee_name: false,
    employee_name: '',
    set_date_transaction: false,
    start_date_transaction: '2006-01-02T15:04:05Z',
    end_date_transaction: '2006-01-02T15:04:05Z',
    set_is_shift_close: false,
    is_shift_close: false,
  },
  limit: 100,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
