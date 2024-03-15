import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface FilterRedeemPoint {
  set_rule_redeem_point_id?: boolean;
  guid?: string;
  set_name?: boolean;
  name?: string;
  set_code_rule?: boolean;
  code_rule?: string;
  set_type_rule?: boolean;
  type_rule?: any;
  set_status?: boolean;
  status?: boolean;
  set_exchange_type?: boolean;
  exchange_type?: any;
}

export interface RedeemPoint {
  guid?: string;
  type_rule?: string;
  code_rule?: string;
  name?: string;
  description?: string;
  exchange_type?: string;
  exchange_point?: number;
  exchange_amount?: number;
  rule_days?: any;
  terms_and_condition?: any;
  rule_terms_condition?: any;
  status?: boolean;
}

export type RedeemPointQueryResponse = BaseResponse<Array<RedeemPoint>>

export const initialFilter: BaseRequest<FilterRedeemPoint> = {
  filter: {
    set_rule_redeem_point_id: false,
    guid: "",
    set_name: false,
    name: "",
    set_code_rule: false,
    code_rule: "",
    set_type_rule: false,
    type_rule: [],
    set_status: false,
    status: false,
    set_exchange_type: false,
    exchange_type: []
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
