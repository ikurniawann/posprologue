import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface FilterMembershipLevel {
  set_level_membership_id?: boolean;
  guid?: string;
  set_level_name?: boolean;
  level_name?: string;
  set_amount_range?: boolean;
  amount_from?: number;
  amount_to?: number;
  set_transaction_range?: boolean;
  transaction_from?: number;
  transaction_to?: number;
}

export interface MembershipLevel {
  guid?: string;
  level_name?: string;
  level_description?: string;
  target_amount?: number;
  target_transaction?: number;
  image_url?: string;
  level_membership_order?: number;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export type MembershipLevelQueryResponse = BaseResponse<Array<MembershipLevel>>

export const initialFilter: BaseRequest<FilterMembershipLevel> = {
  filter: {
    set_level_membership_id: false,
    guid: '',
    set_level_name: false,
    level_name: '',
    set_amount_range: false,
    amount_from: 0,
    amount_to: 0,
    set_transaction_range: false,
    transaction_from: 0,
    transaction_to: 0
  },
  limit: 10,
  page: 1,
  order: 'level_membership_order',
  sort: 'ASC',
}
