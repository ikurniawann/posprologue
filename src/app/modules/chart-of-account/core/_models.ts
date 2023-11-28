import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface ChartofAccount {
  id?: string;
  is_looked?: boolean;
  account_code?: string;
  account_name?: Name;
  is_automation?: boolean;
  brand?: Brand;
  account_category?: AccountCategory;
}

export interface Brand {
  id?: string;
  brand?: string;
}

export interface AccountCategory {
  guid?: string;
  created_at?: Date;
  order_point?: string;
  category_name?: Name;
  normal_balance?: number;
  is_child_category?: boolean;
  assets_liabilities?: number;
}

export interface Name {
  en: string;
  id: string;
}

export interface FilterChartofAccount {
  set_account_category_id?: boolean;
  account_category_id?: string;
  set_is_looked?: boolean;
  is_looked?: boolean;
  set_is_automation?: boolean;
  is_automation?: boolean;
  set_account_code?: boolean;
  account_code?: string;
  set_account_name?: boolean;
  account_name?: string;
}

export type ChartofAccountQueryResponse = BaseResponse<Array<ChartofAccount>>

export const initialFilter: BaseRequest<FilterChartofAccount> = {
  filter: {
    set_account_category_id: false,
    account_category_id: '',
    set_is_looked: false,
    is_looked: false,
    set_is_automation: false,
    is_automation: false,
    set_account_code: false,
    account_code: '',
    set_account_name: false,
    account_name: ''
  },
  limit: 99999,
  page: 1,
  order: 'account_code',
  sort: 'ASC',
}
