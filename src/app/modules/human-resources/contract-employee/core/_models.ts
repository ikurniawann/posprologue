import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterContractEmployee = {
  set_employee_name? : boolean;
  employee_name? : string;
  set_brand_guid? : boolean;
  set_sub_brand_guid? : boolean;
  set_outlet_guid? : boolean;
  outlet_guid? : any[];
  brand_guid? : any[];
  sub_brand_guid? : any[];
  outlet_data? : any[];
  brand_data? : any[];
  sub_brand_data? : any[];
  outlet_name? : any[];
  set_contract_type? : boolean;
  contract_type? : any[];
  set_department? : boolean;
  department? : string;
  set_job_title? : boolean;
  job_title? : string;
  set_job_level? : boolean;
  job_level? : string;
  set_join_date? : boolean;
  start_join_date? : string;
  end_join_date? : string;
  set_start_of_contract? : boolean;
  start_start_of_contract? : string;
  end_start_of_contract? : string;
  set_end_of_contract? : boolean;
  start_end_of_contract? : string;
  end_end_of_contract? : string;
  set_contract_status? : boolean;
  contract_status? : any[];
  set_status? : boolean;
  status? : any[];
  set_company? : boolean;
  company? : string;
  set_expired_in_month? : boolean;
  expired_in_month? : number;
}

export interface ContractEmployee {
  guid? : string;
  status? : string;
  company? : string;
  job_level? : string;
  job_title? : string;
  join_date? : string;
  allowances? : any;
  brand_guid? : string;
  brand_name? : string;
  department? : string;
  file_upload? : any;
  outlet_data? : OutletData;
  outlet_guid? : string;
  basic_salary? : any;
  contract_type? : string;
  employee_data? : EmployeeData;
  employee_guid? : string;
  sub_brand_guid? : string;
  sub_brand_name? : string;
  contract_status? : string;
  end_of_contract? : string;
  start_of_contract? : string;
  length_of_contract? : string;
}

export interface EmployeeData {
  nik? : string;
  guid? : string;
  npwp? : string;
  email? : string;
  gender? : string;
  job_id? : string;
  skills? : string[];
  status? : string;
  id_card? : string;
  about_me? : string;
  brand_id? : string;
  fullname? : string;
  group_id? : string;
  nickname? : string;
  bank_name? : string;
  education? : string;
  expertise? : string;
  interests? : string;
  join_date? : string;
  outlet_id? : string;
  cv_file_url? : string;
  bank_account? : string;
  phone_number? : string;
  date_of_birth? : string;
  department_id? : string;
  marital_status? : string;
  address_id_card? : string;
  address_domicile? : string;
  insurance_number? : string;
  url_social_media? : URLSocialMedia[];
  url_profile_picture? : string;
  bpjs_ketenagakerjaan? : string;
  insurance_institution? : string;
}

export interface URLSocialMedia {
  url? : string;
  platform? : string;
  usernames? : string;
}

export interface OutletData {
  area? : string;
  guid? : string;
  name? : string;
  email? : string;
  address? : string;
  city_id? : string;
  brand_id? : string;
  group_id? : string;
  city_name? : string;
  image_url? : string;
  region_id? : string;
  brand_name? : string;
  group_name? : string;
  url_tiktok? : string;
  description? : string;
  outlet_code? : string;
  region_name? : string;
  url_website? : string;
  phone_number? : string;
  url_instagram? : string;
}

export type ContractEmployeeQueryResponse = BaseResponse<Array<ContractEmployee>>

export const initialFilter : BaseRequest<FilterContractEmployee> = {
  filter : {
    set_employee_name : false,
    employee_name : "",
    set_outlet_guid : false,
    outlet_guid : [],
    outlet_data : [],
    set_contract_type : false,
    contract_type : [],
    set_department : false,
    department : "",
    set_job_title : false,
    job_title : "",
    set_job_level : false,
    job_level : "",
    set_join_date : false,
    start_join_date : "",
    end_join_date : "",
    set_start_of_contract : false,
    start_start_of_contract : "",
    end_start_of_contract : "",
    set_end_of_contract : false,
    start_end_of_contract : "",
    end_end_of_contract : "",
    set_contract_status : false,
    contract_status : [],
    set_status : false,
    status : [],
    brand_guid : [],
    brand_data : [],
    set_company : false,
    company : ""
  },
  limit : 10,
  page : 1,
  order : 'created_at',
  sort : 'DESC',
}

export const initialFilterExpiringTwoMonth : BaseRequest<FilterContractEmployee> = {
  filter : {
    set_employee_name : false,
    employee_name : "",
    set_outlet_guid : false,
    outlet_guid : [],
    set_contract_type : false,
    contract_type : [],
    set_department : false,
    department : "",
    set_job_title : false,
    job_title : "",
    set_job_level : false,
    job_level : "",
    set_join_date : false,
    start_join_date : "",
    end_join_date : "",
    set_start_of_contract : false,
    start_start_of_contract : "",
    end_start_of_contract : "",
    set_end_of_contract : false,
    start_end_of_contract : "",
    end_end_of_contract : "",
    set_contract_status : false,
    contract_status : [],
    set_status : false,
    status : [],
    set_company : false,
    company : "",
    set_expired_in_month : true,
    expired_in_month : 2
  },
  limit : 10,
  page : 1,
  order : 'created_at',
  sort : 'DESC',
}
