import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterAssistanceTherapist = {
  set_employee_guid?: boolean
  employee_guid_value?: string[]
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
    employee_guid_value: [],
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
  sort: 'DESC',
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

export type FilterMappingOutletPic = {
  set_employee_name?: boolean
  employee_name?: string
  set_employee_guid?: boolean
  employee_guid?: string
  set_role?: boolean
  role?: string[]
}

export const initialFilterMappingOutletPic: BaseRequest<FilterMappingOutletPic> = {
  filter: {
    set_employee_name: false,
    employee_name: '',
    set_employee_guid: false,
    employee_guid: '',
    set_role: false,
    role: [],
  },
  limit: 1,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}

export type MappingOutletPic = {
  role?: string
  count_outlet?: number
  employee_guid?: string
  employee_data?: EmployeeData
  outlet_data?: OutletData[]
}

export type OutletData = {
  guid?: string
  name?: string
  email?: string
  region?: Region
  brand_id?: string
  group_id?: string
  image_url?: string
  brand_name?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
  group_name?: string
  url_tiktok?: string
  description?: string
  outlet_code?: string
  url_website?: string
  phone_number?: string
  sub_brand_id?: string
  url_instagram?: string
  sub_brand_name?: string
  outlet_organization?: string
  outlet_configuration?: string
}

export type Region = {
  area?: string
  address?: string
  city_id?: string
  city_name?: string
  region_id?: string
  region_name?: string
}
export type EmployeeData = {
  job?: Job
  guid?: string
  npwp?: string
  email?: string
  gender?: string
  outlet?: Outlet
  skills?: string[]
  status?: string
  id_card?: string
  about_me?: string
  fullname?: string
  nickname?: string
  bank_name?: string
  education?: string
  expertise?: string
  interests?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
  cv_file_url?: string
  bank_account?: string
  phone_number?: string
  date_of_birth?: string
  marital_status?: string
  address_id_card?: string
  address_domicile?: string
  insurance_number?: string
  url_social_media?: UrlSocialMedia[]
  url_profile_picture?: string
  bpjs_ketenagakerjaan?: string
  insurance_institution?: string
}

export type Job = {
  nik?: string
  job_id?: string
  join_date?: string
  department_id?: string
  department_name?: string
}

export type Outlet = {
  brand_id?: string
  group_id?: string
  outlet_id?: string
  brand_name?: string
  group_name?: string
  outlet_name?: string
  sub_brand_id?: string
  sub_brand_name?: string
}

export type UrlSocialMedia = {
  url?: string
  platform?: string
  usernames?: string
}

export type SelectedAssistanceTherapist = {
  outlet_from_guid?: string
  outlet_from_name?: string
  outlet_to_guid?: string
  outlet_to_name?: string
  employee_guid?: string
  employee_name?: string
}

export type AssistanceTherapistResponse = BaseResponse<Array<AssistanceTherapist>>
export type MappingOutletPicResponse = BaseResponse<Array<MappingOutletPic>>
