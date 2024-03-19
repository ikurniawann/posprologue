import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface FilterMembershipType {
  set_membership_type_guid?: boolean;
  guid?: string;
  set_name?: boolean;
  name?: string;
  set_duration_type?: boolean;
  duration_type?: any;
}

export interface MembershipType {
  guid?: string;
  name?: string;
  description?: string;
  image_url?: string;
  duration_type?: string;
  duration_value?: number;
  price?: number;
  membership_type_order?: number;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export type MembershipTypeQueryResponse = BaseResponse<Array<MembershipType>>

export const initialFilter: BaseRequest<FilterMembershipType> = {
  filter: {
    set_membership_type_guid: false,
    guid: '',
    set_name: false,
    name: '',
    set_duration_type: false,
    duration_type: []
  },
  limit: 10,
  page: 1,
  order: 'membership_type_order',
  sort: 'ASC',
}