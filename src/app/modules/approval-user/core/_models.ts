import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface ApprovalLogUserRequest {
  outlet_id?: string
  workflow_id?: string
  request_value_id?: string
  request_value_data?: any,
  reference_document?: string
  remarks?: string
  status?: string
}

export type FilterApprovalLogUser = {
  set_outlet_id?: boolean
  outlet_id?: string
  set_activity_type?: boolean
  activity_type?: string
  set_user_requester_name?: boolean
  requester_name?: string
  requester_id?: string
  set_status?: boolean
  status?: string
  set_reference_document?: boolean
  reference_document?: string
  set_created_at_range?: boolean
  created_at_from?: string
  created_at_to?: string
}

export type ApprovalLogUser = {
  id?: string
  user?: ApprovalLogUserUser
  outlet?: ApprovalLogUserOutlet
  activity_type?: string
  request_value_data?: any
  user_requester?: ApprovalLogUserUserRequester
  reference_document?: string
  remarks?: string
  status?: string
  created_at?: string
}

export type ApprovalLogUserUser = {
  id?: string,
  name?: string
  job_title?: string
}

export type ApprovalLogUserOutlet = {
  id?: string
  name?: string
}

export type ApprovalLogUserUserRequester = {
  id?: string
  name?: string
}

export type ApprovalLogUserQueryResponse = BaseResponse<Array<ApprovalLogUser>>

export const initialApprovalLoguser: ApprovalLogUser = {
  id: '',
  user: {
    id: '',
    name: ''
  },
  outlet: {
    id: '',
    name: ''
  },
  activity_type: '',
  request_value_data: null,
  user_requester: {
    id: '',
    name: ''
  },
  reference_document: '',
  remarks: '',
  status: '',
  created_at: ''
}

export const initialFilterApprovalLogUser: BaseRequest<FilterApprovalLogUser> = {
  filter: {
    set_outlet_id: false,
    outlet_id: '',
    set_activity_type: false,
    activity_type: '',
    set_user_requester_name: false,
    requester_name: '',
    requester_id: '',
    set_status: false,
    status: '',
    set_reference_document: false,
    reference_document: '',
    set_created_at_range: false,
    created_at_from: '0001-01-01T00:00:00Z',
    created_at_to: '0001-01-01T00:00:00Z',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

