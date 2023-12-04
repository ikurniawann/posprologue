import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface ProfitLoss {
  category?:               Category;
    accounts?:               Account[];
    total_balance_category?: number;
}

export interface Account {
  id?:           string;
  brand?:        Brand;
  account_code?: string;
  account_name?: Name;
  is_looked?:    boolean;
  balance?:      number;
}

export interface Name {
  en?: string;
  id?: string;
}

export interface Brand {
  id?:    string;
  brand?: string;
}

export interface Category {
  assets_liability_number?: number;
  assets_liability?:        string;
  guid?:                    string;
  is_child_category?:       boolean;
  order_point?:             string;
  category_name?:           Name;
  normal_balance?:          number;
  created_at?:              Date;
}


export interface FilterProfitLoss {
  set_brand?:              boolean;
    brand_id_array?:         any[];
    set_region?:             boolean;
    region_id_array?:        any[];
    set_city?:               boolean;
    city_id_array?:          any[];
    set_sub_brand?:          boolean;
    sub_brand_id_array?:     any[];
    set_outlet_area?:        boolean;
    outlet_area_array?:      any[];
    set_outlet?:             boolean;
    outlet_id_array?:        any[];
    set_journal_date_range?: boolean;
    journal_date_from?:      string;
    journal_date_to?:        string;
}

export type ProfitLossQueryResponse = BaseResponse<Array<ProfitLoss>>

export const initialFilter: FilterProfitLoss = {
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
  set_journal_date_range: false,
  journal_date_from: '0001-01-01T00:00:00Z',
  journal_date_to: '0001-01-01T00:00:00Z'
}
