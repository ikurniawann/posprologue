import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface FilterVoucher {
  set_voucher_guid?: boolean;
  guid?: string;
  set_voucher_category_guid?: boolean;
  voucher_category_guid?: any[];
  set_name?: boolean;
  name?: string;
  set_code_voucher?: boolean;
  code_voucher?: string;
  set_status?: boolean;
  status?: boolean;
  set_outlet_id?: boolean;
  outlet_id?: any;
}
export interface Voucher {
  guid?: string;
  voucher_category_id?: string;
  voucher_category?: VoucherCategory;
  voucher_type?: string;
  name?: string;
  code_master?: string;
  code_voucher?: string;
  exchange_point?: number;
  image_url?: string;
  description?: string;
  start_claim_date?: any;
  end_claim_date?: any;
  expired_date?: any;
  limit_user?: number;
  rule_days?: RuleDay[];
  rule_terms_condition?: any;
  type_value?: string;
  voucher_value?: string;
  stock?: number;
  is_show?: boolean;
  status?: boolean;
  temp_outlet?: any;
  outlet_id?: any;
  add_outlet_id?: any[];
  remove_outlet_id?: string[];
  outlet_data?: Outlet[];
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export interface RuleDay {
  day?: string;
}

export interface VoucherCategory {
  guid?: string;
  name?: string;
  description?: string;
  image_url?: string;
  status?: boolean;
}

export interface Outlet {
  guid?: string;
  outlet_name?: string;
}


export type VoucherQueryResponse = BaseResponse<Array<Voucher>>

export const initialFilter: BaseRequest<FilterVoucher> = {
  filter: {
    set_voucher_guid: false,
    guid: '',
    set_voucher_category_guid: false,
    voucher_category_guid: [],
    set_name: false,
    name: '',
    set_code_voucher: false,
    code_voucher: '',
    set_status: false,
    status: false
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}