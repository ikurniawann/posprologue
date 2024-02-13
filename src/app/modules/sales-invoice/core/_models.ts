import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment';

export interface SalesInvoice {
  id?: string;
  tax?: number;
  detail?: Detail[];
  outlet?: PartnerClass;
  status?: string;
  partner?: PartnerClass;
  remarks?: null;
  revenue?: number;
  discount?: Additional[];
  additional?: Additional[];
  created_at?: string;
  created_by?: string;
  deleted_at?: null;
  deleted_by?: null;
  updated_at?: string;
  updated_by?: string;
  grand_total?: number;
  outstanding?: number;
  service_fee?: number;
  invoice_date?: string;
  total_payment?: number;
  invoice_number?: string;
  total_discount?: number;
  invoice_due_date?: string;
  total_additional?: number;
  revenue_share_outlet?: number;
  service_share_outlet?: number;
  transaction_end_date?: string;
  revenue_share_partner?: number;
  service_share_partner?: number;
  transaction_start_date?: string;
  revenue_excluded_tax_service?: number;
}

export interface Additional {
  id?: string;
  tax?: number;
  vat?: number;
  item?: string;
  name?: string;
  amount?: number;
  description?: string;
}

export interface Detail {
  id?: string;
  transaction_data?: TransactionData;
}

export interface TransactionData {
  guid?: string;
  outlet?: TransactionDataOutlet;
  remarks?: string;
  rounding?: number;
  total_qty?: number;
  created_at?: Date;
  created_by?: string;
  grandtotal?: number;
  total_cogs?: number;
  updated_at?: null;
  updated_by?: null;
  outstanding?: number;
  booking_data?: BookingData;
  custom_field?: CustomField;
  reference_id?: string;
  total_amount?: number;
  customer_guid?: string;
  customer_name?: string;
  total_discount?: number;
  total_subtotal?: number;
  transaction_type?: string;
  total_gross_sales?: number;
  total_service_fee?: number;
  status_transaction?: string;
  total_gross_profit?: number;
  transaction_number?: string;
  additional_amount_tax?: number;
  total_product_discount?: number;
  total_transaction_item?: number;
  additional_amount_service?: number;
  revenue_exlcude_tax_service?: number;
}

export interface BookingData {
  type_order?: string;
  type_facility?: string;
  therapist_name?: string;
}

export interface CustomField {
  payment_method_id?: string;
  payment_channel_id?: string;
}

export interface TransactionDataOutlet {
  brand_guid?: string;
  brand_name?: string;
  group_guid?: null;
  group_name?: null;
  outlet_area?: string;
  outlet_guid?: string;
  outlet_name?: string;
  outlet_address?: null;
  sub_brand_guid?: string;
  sub_brand_name?: string;
}

export interface PartnerClass {
  id?: string;
  name?: string;
  address?: string;
  organization?: Organization;
}

export interface UGrid {
  unpaid_invoices?: Invoices;
  overdue_invoices?: Invoices;
  paid_invoices?: Invoices;
  total_invoices?: Invoices;
}

export interface Invoices {
  total_amount?: number;
  qty?: number;
}

export interface Organization {
  name?: string;
  bank_name?: string;
  bank_account?: string;
}

export interface FilterSalesInvoice {
  set_invoice_number?: boolean;
  invoice_number?: string;
  set_outlet_id?: boolean;
  outlet_id?: string;
  set_partner_id?: boolean;
  partner_id?: string;
  set_status?: boolean;
  status?: string;
  set_invoice_date_range?: boolean;
  invoice_date_range_from?: string;
  invoice_date_range_to?: string;
  set_invoice_due_date_range?: boolean;
  invoice_due_date_range_from?: string;
  invoice_due_date_range_to?: string;
  set_transaction_start_date_range?: boolean;
  transaction_start_date_from?: string;
  transaction_start_date_to?: string;
  set_transaction_end_date_range?: boolean;
  transaction_end_date_from?: string;
  transaction_end_date_to?: string;
}

export type SalesInvoiceQueryResponse = BaseResponse<Array<SalesInvoice>>
export type UGridInvoiceQueryResponse = BaseResponse<UGrid>

export const initialFilterSalesInvoice: FilterSalesInvoice = {
  set_invoice_number: false,
  invoice_number: '',
  set_outlet_id: false,
  outlet_id: '',
  set_partner_id: false,
  partner_id: '',
  set_status: false,
  status: '',
  set_invoice_date_range: false,
  invoice_date_range_from: moment().local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
  invoice_date_range_to: moment().local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
  set_invoice_due_date_range: false,
  invoice_due_date_range_from: '0001-01-01T00:00:00Z',
  invoice_due_date_range_to: '0001-01-01T00:00:00Z',
  set_transaction_start_date_range: false,
  transaction_start_date_from: moment().local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
  transaction_start_date_to: moment().local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
  set_transaction_end_date_range: false,
  transaction_end_date_from: '0001-01-01T00:00:00Z',
  transaction_end_date_to: moment().local().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
}

export const initialFilter: BaseRequest<FilterSalesInvoice> = {
  filter: initialFilterSalesInvoice,
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
