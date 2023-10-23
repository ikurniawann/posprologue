import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface MappingOutletPic {
  role?: string;
  count_outlet?: number;
  employee_data?: EmployeeData;
  employee_guid?: string;
}

export interface EmployeeData {
  job?: Job;
  guid?: string;
  npwp?: string;
  email?: string;
  gender?: string;
  outlet?: Outlet;
  skills?: string[];
  status?: string;
  id_card?: string;
  about_me?: string;
  fullname?: string;
  nickname?: string;
  bank_name?: string;
  education?: string;
  expertise?: string;
  interests?: string;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
  cv_file_url?: string;
  bank_account?: string;
  phone_number?: string;
  date_of_birth?: Date;
  marital_status?: string;
  address_id_card?: string;
  address_domicile?: string;
  insurance_number?: string;
  url_social_media?: URLSocialMedia[];
  url_profile_picture?: string;
  bpjs_ketenagakerjaan?: string;
  insurance_institution?: string;
}

export interface Job {
  nik?: string;
  job_id?: string;
  job_name?: string;
  join_date?: Date;
  department_id?: string;
  department_name?: string;
}

export interface Outlet {
  brand_id?: string;
  group_id?: string;
  outlet_id?: string;
  brand_name?: string;
  group_name?: string;
  outlet_name?: string;
  sub_brand_id?: string;
  sub_brand_name?: string;
}

export interface URLSocialMedia {
  url?: string;
  platform?: string;
  usernames?: string;
}

export interface FilterMappingOutletPic {
  set_employee_name?: boolean;
  employee_name?: string;
  set_employee_guid?: boolean;
  employee_guid?: string;
  set_role?: boolean;
  role?: any[];
}

export type MappingOutletPicQueryResponse = BaseResponse<Array<MappingOutletPic>>

export const initialFilter: BaseRequest<FilterMappingOutletPic> = {
  filter: {
    set_employee_name: false,
    employee_name: '',
    set_employee_guid: false,
    employee_guid: '',
    set_role: false,
    role: [] 
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
