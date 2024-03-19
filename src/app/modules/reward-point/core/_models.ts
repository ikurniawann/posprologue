import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface FilterRewardPoint {
  set_rule_reward_point_id?: boolean;
  guid?: string;
  set_name?: boolean;
  name?: string;
  set_code_rule?: boolean;
  code_rule?: string;
  set_type_rule?: boolean;
  type_rule?: any;
  set_status?: boolean;
  status?: boolean;
  set_reward_type?: boolean;
  reward_type?: any;
}

export interface RewardPoint {
  guid?: string;
  type_rule?: string;
  code_rule?: string;
  name?: string;
  description?: string;
  reward_type?: string;
  reward_value?: number;
  reward_transaction_point?: number;
  reward_member_point?: number;
  rule_start_date?: any;
  rule_end_date?: any;
  rule_days?: RuleDay[];
  terms_and_condition?: RuleTermCondition[];
  rule_terms_condition?: RuleTermCondition[];
  rule_limit_periode?: string;
  rule_limit_use?: number;
  limit_user?: number;
  status?: boolean;
}

export interface RuleDay {
  day?: string;
}

export interface RuleTermCondition {
  type?: string;
  value?: string;
}


export type RewardPointQueryResponse = BaseResponse<Array<RewardPoint>>

export const initialFilter: BaseRequest<FilterRewardPoint> = {
  filter: {
    set_rule_reward_point_id: false,
    guid: '',
    set_name: false,
    name: '',
    set_code_rule: false,
    code_rule: '',
    set_type_rule: false,
    type_rule: [],
    set_status: false,
    status: false,
    set_reward_type: false,
    reward_type: []
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}