import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment';

export interface ReportTransaction {
  transaction_product?: TransactionProduct[];
  transaction_payment?: TransactionPayment[];
  transaction_summary?: TransactionSummary;
  outlet?: Outlet;
  transaction_id?: string[];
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
  total_revenue_exlcude_tax_service?: number;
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
}

export interface FilterReportTransaction {
  outlet_guid?: string
  start_date?: Date
  end_date?: Date
}

export type ReportTransactionQueryResponse = BaseResponse<ReportTransaction>

export const initialFilter: FilterReportTransaction = {
  outlet_guid: '',
  start_date: moment().toDate(),
  end_date: moment().toDate()
}
