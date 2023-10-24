import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface MappingOutletPic {
  role?: string;
  count_outlet?: number;
  employee_data?: EmployeeData;
  employee_guid?: string;
  outlet_data?: OutletDatum[];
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

export interface OutletDatum {
  guid?: string;
  group_id?: string;
  group_name?: string;
  brand_id?: string;
  brand_name?: string;
  sub_brand_id?: string;
  sub_brand_name?: string;
  outlet_code?: null | string;
  name?: string;
  phone_number?: string;
  email?: string;
  url_instagram?: null;
  url_tiktok?: null;
  url_website?: null;
  description?: null;
  image_url?: null;
  region?: Region;
  outlet_configuration?: OutletConfiguration | null;
  outlet_organization?: OutletOrganization | null;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export interface OutletConfiguration {
  guid?: string;
  outlet_guid?: string;
  tax_amount?: number;
  service_amount?: number;
  tax_order_number?: number;
  email?: Email[];
  buffer_time?: number;
  expired_time?: number;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export interface Email {
  type?: string;
  email?: string;
  custom_field?: string;
}

export interface OutletOrganization {
  guid?: string;
  outlet_guid?: string;
  outlet_organization_guid?: string;
  outlet_organization_data?: OutletOrganizationData;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export interface OutletOrganizationData {
  guid?: string;
  organization_name?: string;
  bank_name?: string;
  bank_account?: string;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export interface Region {
  area?: string;
  region_id?: string;
  region_name?: string;
  city_id?: string;
  city_name?: string;
  address?: string;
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
