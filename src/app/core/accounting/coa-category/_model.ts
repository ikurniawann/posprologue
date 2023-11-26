import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterCOACategory = {
  set_is_child_category?: boolean;
  is_child_category?: boolean;
  set_order_point?: boolean;
  order_point?: string;
  set_category_name?: boolean;
  category_name?: string;
  set_normal_balance?: boolean;
  normal_balance?: number;
  set_assets_liabilities?: boolean;
  assets_liabilities?: number;
}

export const initialFilterCOACategory: BaseRequest<FilterCOACategory> = {
  filter: {
    set_is_child_category: false,
    is_child_category: false,
    set_order_point: false,
    order_point: '',
    set_category_name: false,
    category_name: '',
    set_normal_balance: false,
    normal_balance: 1, // 1 = DEBET, 2 = CREDIT
    set_assets_liabilities: false,
    assets_liabilities: 1 // 1 AKTIVA, 2 = PASIVA
  },
  limit: 50,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export type CoaCategory = {
  id?: string;
  order_point?: string;
  category_name?: CategoryName;
  normal_balance?: number;
  is_child_category?: boolean;
  assets_liabilities?: number;
}

export interface CategoryName {
  en?: string;
  id?: string;
}

export type CoaCategoryResponse = BaseResponse<Array<CoaCategory>>
