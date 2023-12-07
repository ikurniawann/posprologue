import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request';

export interface FilterTransaction {
  set_transaction_guid?: boolean;
  param_transaction_guid?: string;
  set_transaction_number?: boolean;
  param_transaction_number?: string;
  set_customer_guid?: boolean;
  param_customer_guid?: string;
  set_customer_name?: boolean;
  param_customer_name?: string;
  set_outlet_guid?: boolean;
  param_outlet_guid?: string;
  set_outlet_area?: boolean;
  param_outlet_area?: string;
  set_sub_brand_guid?: boolean;
  param_sub_brand_guid?: string;
  set_sub_brand_name?: boolean;
  param_sub_brand_name?: string;
  set_brand_guid?: boolean;
  param_brand_guid?: string;
  set_brand_name?: boolean;
  param_brand_name?: string;
  set_start_transaction_date?: boolean;
  param_start_transaction_date?: string;
  set_end_transaction_date?: boolean;
  param_end_transaction_date?: string;
  set_start_payment_date?: boolean;
  param_start_payment_date?: string;
  set_end_payment_date?: boolean;
  param_end_payment_date?: string;
  set_status?: boolean;
  param_status?: string[];
}

export interface TransactionRequest {
  outlet_guid?: string;
  customer_guid?: string;
  customer_name?: string;
  transaction_type?: string;
  remarks?: string;
  reference_id?: string;
  product?: Product[];
}

export interface Product {
  product_guid?: string;
  product_category_id?: string;
  product_name?: string;
  product_category_name?: string;
  product_thumbnail?: string;
  varian_guid?: string;
  varian_name?: string;
  varian_sku?: string;
  sell_price?: number;
  qty?: number;
  hpp?: number;
  price?: number;
  discount?: number;
  discount_type?: string;
  remarks?: string;
}

export interface Transaction {
  guid?: string;
  transaction_number?: string;
  outlet?: Outlet;
  customer_guid?: string;
  customer_name?: string;
  transaction_type?: string;
  total_qty?: number;
  total_gross_sales?: number;
  total_cogs?: number;
  total_gross_profit?: number;
  total_product_discount?: number;
  total_subtotal?: number;
  total_discount?: number;
  revenue_exlcude_tax_service?: number;
  additional_amount_tax?: number;
  additional_amount_service?: number;
  rounding?: number;
  grandtotal?: number;
  total_service_fee?: number;
  total_amount?: number;
  outstanding?: number;
  status_transaction?: string;
  remarks?: string;
  reference_id?: string;
  custom_field?: any;
  booking_data?: any;
  created_at?: any;
  updated_at?: any;
  updated_by?: any;
  total_transaction_item?: number;
  transaction_item?: TransactionItem[];
}

export interface Outlet {
  outlet_guid?: string;
  outlet_name?: string;
  outlet_address?: any;
  outlet_area?: string;
  sub_brand_guid?: string;
  sub_brand_name?: string;
  brand_guid?: string;
  brand_name?: string;
  group_guid?: any;
  group_name?: any;
}

export interface TransactionItem {
  guid?: string;
  product_guid?: string;
  product_name?: string;
  product_thumbnail?: string;
  varian_guid?: string;
  varian_sku?: string;
  varian_name?: string;
  qty?: number;
  hpp?: number;
  price?: number;
  gross_sales?: number;
  discount?: number;
  sell_price?: number;
  subtotal?: number;
  total_discount?: number;
  total_cogs?: number;
  gross_profit?: number;
  remarks?: string;
}


export type TransactionQueryResponse = BaseResponse<Array<Transaction>>


export interface DiscountRequest {
  transaction_guid?: string;
  discount?: Discount;
  remarks?: string;
}

export interface Discount {
  guid?: string;
  discount_type?: string;
  discount_value?: string;
}

export type DiscountQueryResponse = BaseResponse<any>

export const initialFilterTransaction: BaseRequest<FilterTransaction> = {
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
    param_start_transaction_date: '2023-11-01T00:00:00Z',
    set_end_transaction_date: false,
    param_end_transaction_date: '2023-11-01T00:00:00Z',
    set_start_payment_date: false,
    param_start_payment_date: '2023-11-01T00:00:00Z',
    set_end_payment_date: false,
    param_end_payment_date: '2023-11-01T00:00:00Z',
    set_status: true,
    param_status: ["Completed"]
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}