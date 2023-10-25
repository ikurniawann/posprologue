import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { PartnerOrganization } from '../../outlet/core/_models'

export type FilterAssistanceTherapist = {
  set_employee_guid?: boolean
  stemployee_guid_valueatus?: string[]
  set_created_by?: boolean
  set_outlet_guid_before?: boolean
  outlet_guid_before_value?: string[]
  set_outlet_guid_after?: boolean
  outlet_guid_after_value?: string[]
  set_status_perbantuan?: boolean
  status_perbantuan_value?: string[]
  set_created_at_range?: boolean
  created_at_from_value?: string
  created_at_to_value?: string
}

export const initialFilterAssistanceTherapist: BaseRequest<FilterAssistanceTherapist> = {
  filter: {
    set_employee_guid: false,
    stemployee_guid_valueatus: [],
    set_created_by: false,
    set_outlet_guid_before: false,
    outlet_guid_before_value: [],
    set_outlet_guid_after: false,
    outlet_guid_after_value: [],
    set_status_perbantuan: false,
    status_perbantuan_value: [],
    set_created_at_range: false,
    created_at_from_value: '',
    created_at_to_value: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}

export type AssistanceTherapist = {
  guid?: string
  status?: string
  duration?: number
  created_at?: Date
  deleted_at?: Date
  deleted_by?: string
  updated_at?: Date
  employee_guid?: string
  employee_name?: string
  created_by_guid?: string
  created_by_name?: string
  updated_by_guid?: string
  updated_by_name?: string
  outlet_after_guid?: string
  outlet_after_name?: string
  status_perbantuan?: string
  employee_job_title?: string
  outlet_before_guid?: string
  outlet_before_name?: string
  created_by_job_title?: string
}

export type AssistanceTherapistResponse = BaseResponse<Array<AssistanceTherapist>>
