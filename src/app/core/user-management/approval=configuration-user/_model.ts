import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterApprovalConfigurationUser = {
  set_workflow_id?:           boolean;
    workflow_id?:               string;
    set_approval_order_number?: boolean;
    approval_order_number?:     number;
    set_approval_user_id?:      boolean;
    approval_user_id?:          string;
}

export const initialFilterApprovalConfigurationUser: BaseRequest<FilterApprovalConfigurationUser> = {
  filter: {
    set_workflow_id: false,
        workflow_id: "",
        set_approval_order_number: false,
        approval_order_number: 0,
        set_approval_user_id: false,
        approval_user_id: ""
  },
  limit: 50,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export type ApprovalConfigurationUser = {
  id?:                    string;
    created_at?:            Date;
    created_by?:            string;
    workflow_id?:           string;
    approval_user?:         ApprovalUser;
    approval_order_number?: number;
}

export interface ApprovalUser {
  id?:        string;
  nik?:       string;
  email?:     string;
  full_name?: string;
}

export type ApprovalConfigurationUserQueryResponse = BaseResponse<Array<ApprovalConfigurationUser>>