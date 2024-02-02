import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment';

export interface ProfitLoss {
  category?: Category;
  accounts?: Account[];
  total_balance_category?: number;
  label_total?: string;
}

export interface ProfitLossParsed {
  assets_liability?: string;
  data?: ProfitLoss[];
  total_liability?: number;
}

export interface Account {
  id?: string;
  brand?: Brand;
  account_code?: string;
  account_name?: Name;
  is_looked?: boolean;
  balance?: number;
}

export interface Name {
  en?: string;
  id?: string;
}

export interface ParentData {
  parent_id?: string;
  parent_name?: Name;
}

export interface Brand {
  id?: string;
  brand?: string;
}

export interface Category {
  assets_liability_number?: number;
  assets_liability?: string;
  guid?: string;
  is_child_category?: boolean;
  order_point?: string;
  category_name?: Name;
  parent_data?: ParentData;
  normal_balance?: number;
  created_at?: Date;
}


export interface FilterProfitLoss {
  set_brand_id?: boolean;
  brand_id_array?: any[];
  set_region?: boolean;
  region_id_array?: any[];
  set_city?: boolean;
  city_id_array?: any[];
  set_sub_brand?: boolean;
  sub_brand_id_array?: any[];
  set_outlet_area?: boolean;
  outlet_area_array?: any[];
  outlet_id_array?: any[];
  set_outlet?: boolean;
  set_journal_date_range?: boolean;
  journal_date_from?: Date;
  journal_date_to?: Date;
}

export type ProfitLossQueryResponse = BaseResponse<Array<ProfitLoss>>

export const initialFilter: FilterProfitLoss = {
  set_brand_id: false,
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
