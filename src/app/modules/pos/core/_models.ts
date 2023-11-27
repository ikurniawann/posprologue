import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface TransactionRequest {
  outlet_guid?:      string;
  customer_guid?:    string;
  customer_name?:    string;
  transaction_type?: string;
  remarks?:          string;
  reference_id?:     string;
  product?:          Product[];
}

export interface Product {
  product_guid?:      string;
  product_name?:      string;
  product_thumbnail?: string;
  varian_guid?:       string;
  varian_name?:       string;
  varian_sku?:        string;
  sell_price?:        number;
  qty?:               number;
  hpp?:               number;
  price?:             number;
  discount?:          number;
  discount_type?:     string;
  remarks?:           string;
}

export interface Transaction {
  guid?:                        string;
  transaction_number?:          string;
  outlet?:                      Outlet;
  customer_guid?:               string;
  customer_name?:               string;
  transaction_type?:            string;
  total_qty?:                   number;
  total_gross_sales?:           number;
  total_cogs?:                  number;
  total_gross_profit?:          number;
  total_product_discount?:      number;
  total_subtotal?:              number;
  total_discount?:              number;
  revenue_exlcude_tax_service?: number;
  additional_amount_tax?:       number;
  additional_amount_service?:   number;
  rounding?:                    number;
  grandtotal?:                  number;
  total_service_fee?:           number;
  total_amount?:                number;
  outstanding?:                 number;
  status_transaction?:          string;
  remarks?:                     string;
  reference_id?:                string;
  custom_field?:                null;
  transaction_item?:            TransactionItem[];
  created_at?:                  Date;
  created_by?:                  string;
  updated_at?:                  null;
  updated_by?:                  null;
}

export interface Outlet {
  outlet_guid?:    string;
  outlet_name?:    string;
  outlet_address?: null;
  outlet_area?:    string;
  sub_brand_guid?: string;
  sub_brand_name?: string;
  brand_guid?:     string;
  brand_name?:     string;
  group_guid?:     null;
  group_name?:     null;
}

export interface TransactionItem {
  guid?:              string;
  product_guid?:      string;
  product_name?:      string;
  product_thumbnail?: string;
  varian_guid?:       string;
  varian_sku?:        string;
  varian_name?:       string;
  qty?:               number;
  hpp?:               number;
  price?:             number;
  gross_sales?:       number;
  discount?:          number;
  sell_price?:        number;
  subtotal?:          number;
  total_discount?:    number;
  total_cogs?:        number;
  gross_profit?:      number;
  remarks?:           string;
}


export type TransactionQueryResponse = BaseResponse<Array<Transaction>>
