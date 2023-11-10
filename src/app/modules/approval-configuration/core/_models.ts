import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface ApprovalConfiguration {
  id?: string;
  activity_type?: string;
  created_by?: string;
  is_sequential?: boolean;
  root_path_approved?: string;
  root_path_rejected?: string;
}

export interface FilterApprovalConfiguration {
  set_activity_type?: boolean;
  activity_type?: string;
  set_root_path_approved?: boolean;
  root_path_approved?: string;
  set_root_path_rejected?: boolean;
  root_path_rejected?: string;
  set_is_sequential?: boolean;
  is_sequential?: boolean;
}

export type ApprovalConfigurationQueryResponse = BaseResponse<Array<ApprovalConfiguration>>

export const initialFilter: BaseRequest<FilterApprovalConfiguration> = {
  filter: {
    set_activity_type: false,
    activity_type: "",
    set_root_path_approved: false,
    root_path_approved: "",
    set_root_path_rejected: false,
    root_path_rejected: "",
    set_is_sequential: false,
    is_sequential: false
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
