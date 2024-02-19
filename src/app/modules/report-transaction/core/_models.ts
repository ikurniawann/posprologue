import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment';

export interface ReportTransaction {
  transaction_product?: TransactionProduct[];
  transaction_payment?: TransactionPayment[];
  transaction_summary?: TransactionSummary;
  outlet?: Outlet;
  transaction_id?: string[];
}

export interface ReportTransactionClosed {
  summary?: Summary[];
  list?: List[];
}

export interface List {
  guid?: string;
  outlet_guid?: string;
  outlet_name?: string;
  is_sales_invoiced?: boolean;
  start_date_transaction?: Date;
  end_date_transaction?: Date;
  total_treatment?: number;
  total_transaction?: number;
  total_gross_sales?: number;
  total_discount_product?: number;
  total_discount_transaction?: number;
  total_subtotal?: number;
  total_revenue_exclude_tax_service?: number;
  total_rounding?: number;
  total_grandtotal?: number;
  total_revenue_share_to_outlet?: number;
  total_revenue_share_to_partner?: number;
  total_service_share_to_outlet?: number;
  total_service_share_to_partner?: number;
  created_at?: Date;
  created_by?: CreatedBy;
}

export interface CreatedBy {
  guid?: string;
  name?: string;
}

export interface Summary {
  outlet_guid?: string;
  total_treatment?: number;
  total_transaction?: number;
  total_gross_sales?: number;
  total_discount_product?: number;
  total_discount_transaction?: number;
  total_subtotal?: number;
  total_tax?: number;
  total_service?: number;
  total_revenue_onhand?: number;
  total_revenue_exclude_tax_service?: number;
  total_rounding?: number;
  total_grandtotal?: number;
  total_revenue_share_to_outlet?: number;
  total_revenue_share_to_partner?: number;
  total_service_share_to_outlet?: number;
  total_service_share_to_partner?: number;
}

export interface Outlet {
  outlet_guid?: string;
  outlet_name?: string;
  outlet_address?: string;
  outlet_phone_number?: string;
  outlet_email?: string;
}

export interface TransactionPayment {
  payment_method_guid?: string;
  payment_method_name?: string;
  total_subtotal?: number;
  total_grandtotal?: number;
  total_payment_amount?: number;
}

export interface TransactionProduct {
  pic_employee_guid?: string;
  pic_employee_name?: string;
  sku_product_name?: string;
  sku_product_variant?: string;
  total_qty?: number;
  total_subtotal?: number;
}
 
export interface TransactionSummary {
  total_transaction?: number;
  total_treatment?: number;
  total_gross_sales?: number;
  total_discount_product?: number;
  total_discount_transaction?: number;
  total_subtotal?: number;
  total_rounding?: number;
  total_grandtotal?: number;
  revenue_share_outlet?: number;
  revenue_share_partner?: number;
  service_share_outlet?: number;
  service_share_partner?: number;
  total_walk_in?: number;
  total_guest_hotel?: number;
  total_cabin?: number;
  total_in_room?: number;
  total_tax?: number;
  total_service?: number;
  total_revenue_exclude_tax_service?: number;
  total_gender_male: number,
  total_gender_female: number,
  total_gender_not_mentioned: number
}

export interface FilterReportTransaction {
  outlet_guid?: string
  start_date?: any
  end_date?: any
}

export interface FilterReportTransactionClosed {
  shift_guid?: string
  set_shift_guid?: boolean
  outlet_guid?: string[]
  set_outlet_guid?: boolean
  start_date?: any
  end_date?: any
  set_is_invoiced?: boolean
  is_invoiced?: boolean
}

export type ReportTransactionQueryResponse = BaseResponse<ReportTransaction>
export type ReportTransactionClosedQueryResponse = BaseResponse<ReportTransactionClosed>

export const initialFilter: FilterReportTransaction = {
  outlet_guid: '',
  start_date: moment().toDate(),
  end_date: moment().toDate(),
}

export const initialFilterClosed: FilterReportTransactionClosed = {
    set_shift_guid: false,
    shift_guid: '',
    set_outlet_guid: false,
    outlet_guid: [],
    set_is_invoiced: true,
    is_invoiced: false,
    start_date: moment().startOf('month').local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
    end_date: moment().local().format('yyyy-MM-DD[T]23:59:59.999999999')+'Z'
}
 