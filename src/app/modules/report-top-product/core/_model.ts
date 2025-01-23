import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment'

export interface ReportTopProduct {
  list?: ReportTopProductList[];
  summary?: Summary;
}

export interface ReportTopProductList {
  modifier?: string;
  total_qty?: number;
  product_id?: string;
  product_name?: string;
  total_product?: number;
  summary_total_product?: number;
  total_discount?: number;
  total_modifier?: number;
  summary_total_modifier?: number;
}

export interface Summary {
  total_qty?: number;
  total_gross_sales?: number;
  total_discount?: number;
  total_product?: number;
  total_modifier?: number;
  total_total_cogs?: number;
  total_gross_profit?: number;
}
// filter
export type ReportTopProductFilter = {
  outlet_id?: string;
  set_status_transaction?: boolean;
  status_transaction?: string[];
  set_date?: boolean;
  with_modifier?: boolean;
  date_from?: string;
  date_to?: string;
  order?: string;
  sort?: string;
}

// response
export type ReportTopProductResponse = BaseResponse<ReportTopProduct>

export const FORMAT_DATE_ONLY = 'yyyy-MM-DD'

export const initialFilterReportTopProduct: ReportTopProductFilter = {
  outlet_id: '', // mandatory
  set_status_transaction: true,
  status_transaction: [
    'Completed'
  ],
  set_date: true,
  with_modifier: true,
  date_from: moment().format(FORMAT_DATE_ONLY),
  date_to: moment().format(FORMAT_DATE_ONLY),
  order: 'total_qty', // product_name, total_qty, total_product
  sort: 'DESC'
}
