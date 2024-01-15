import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterCOA = {
  set_account_category_id?: boolean
  account_category_id?: string
  set_is_looked?: boolean
  is_looked?: boolean
  set_is_automation?: boolean
  is_automation?: boolean
  set_account_code?: boolean
  account_code?: string
  set_account_name?: boolean
  account_name?: string
  set_brand_id?: boolean
  brand_id?: string
  set_order_point?: boolean
  order_point?: string[]
}

export const initialFilterCOA: BaseRequest<FilterCOA> = {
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
    account_name: '',
    set_brand_id: false,
    brand_id: '',
    set_order_point: false,
    order_point: [],
  },
  limit: 50,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export type Coa = {
  id?: string
  is_looked?: boolean
  updated_at?: null
  updated_by?: null
  account_code?: string
  account_name?: Name
  is_automation?: boolean
  account_category?: AccountCategory
}

export interface AccountCategory {
  guid?: string
  created_at?: Date
  order_point?: string
  category_name?: Name
  normal_balance?: number
  is_child_category?: boolean
  assets_liabilities?: number
}

export interface Name {
  en?: string
  id?: string
}

export type CoaResponse = BaseResponse<Array<Coa>>
