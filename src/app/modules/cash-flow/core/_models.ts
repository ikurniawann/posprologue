import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment';

export interface CashFlow {
  header?: string;
  tag?:    Tag[];
}

export interface Tag {
  tag_value?: string;
  account?:   Account[] | null;
}

export interface Account {
  account_code?: string;
  account_name?: string;
  value?:  Value;
  // value?:  Value[];
}

export interface Value {
  week?:  number;
  value?: number;
  beginning_balance?: number;
  total_debit?: number;
  total_credit?: number;
  ending_balance?: number;
}

export interface FilterCashFlow {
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
  journal_date_from?: any;
  journal_date_to?: any;
}

export type CashFlowQueryResponse = BaseResponse<Array<CashFlow>>

export const initialFilter: FilterCashFlow = {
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
  journal_date_to: moment(moment().local().format('yyyy-MM-DD[T]23:59:59.999999999Z')).toDate()
}
