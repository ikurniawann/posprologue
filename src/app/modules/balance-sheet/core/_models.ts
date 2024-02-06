import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment';

export interface BalanceSheet {
  assets_liability_number?: number;
  assets_liability?: string;
  data?: Datum[];
  total_assets_liability?: number;
}

export interface Datum {
  category?: Category;
  accounts?: Account[];
  total_balance_category?: number;
}

export interface Account {
  id?: string;
  brand?: BrandClass;
  assets_liability?: string;
  account_code?: string;
  account_name?: Name;
  is_looked?: boolean;
  normal_balance?: number;
  balance?: number;
}

export interface Name {
  en?: string;
  id?: string;
}

export interface BrandClass {
  id?: string;
  brand?: string;
}

export interface Category {
  guid?: string;
  is_child_category?: boolean;
  order_point?: string;
  category_name?: Name;
  normal_balance?: number;
  created_at?: Date;
}

export interface FilterBalanceSheet {
  set_brand?: boolean;
  brand_id_array?: any[];
  set_region?: boolean;
  region_id_array?: any[];
  set_city?: boolean;
  city_id_array?: any[];
  set_sub_brand?: boolean;
  sub_brand_id_array?: any[];
  set_outlet_area?: boolean;
  outlet_area_array?: any[];
  set_outlet?: boolean;
  outlet_id_array?: any[];
  set_journal_date_range?: boolean;
  journal_date_from?: Date;
  journal_date_to?: Date;
}

export type BalanceSheetQueryResponse = BaseResponse<Array<BalanceSheet>>

export const initialFilter: FilterBalanceSheet = {
  set_brand: false,
  brand_id_array: [],
  set_region: false,
  region_id_array: [],
  set_city: false,
  city_id_array: [],
  set_sub_brand: false,
  sub_brand_id_array: [],
  set_outlet_area: false,
  outlet_area_array: [],
  set_outlet: false,
  outlet_id_array: [],
  set_journal_date_range: true,
  journal_date_from: moment(moment().local().format('yyyy-MM-DD[T]00:00:00[Z]')).toDate(),
  journal_date_to: moment(moment().local().format('yyyy-MM-DD[T]23:59:00[Z]')).toDate()
}
