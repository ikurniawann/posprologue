import {Response} from '../../../../../_metronic/helpers'
export interface IPegawai {
  id?: number
  url_image?: string
  fullname?: string
  nickname?: string
  job_title?: string
  phone_number?: string
  email?: string
  join_date?: string
}

export const IPegawaiDummyState: IPegawai[] = [
  {
    id: 1,
    url_image: '300-1.jpg',
    fullname: 'Dewi Ningsih',
    nickname: 'Icha',
    job_title: 'Therapist',
    phone_number: '081122334455',
    email: 'icha.alaya@gmail.com',
    join_date: '20 September 2020',
  },
  {
    id: 2,
    url_image: '300-2.jpg',
    fullname: 'Santi Astuti',
    nickname: 'Lisa',
    job_title: 'Therapist',
    phone_number: '081122334455',
    email: 'lisa.alaya@gmail.com',
    join_date: '2 February 2020',
  },
  {
    id: 3,
    url_image: '300-3.jpg',
    fullname: 'Lila Astrid',
    nickname: 'Jane',
    job_title: 'Therapist',
    phone_number: '081122334455',
    email: 'jane.alaya@gmail.com',
    join_date: '11 January 2021',
  },
]

export interface EmployeeModel {
  job: Job;
  guid: string;
  npwp: string;
  email: string;
  gender: string;
  outlet: Outlet;
  skills: string[];
  status: string;
  id_card: string;
  about_me: string;
  fullname: string;
  nickname: string;
  bank_name: string;
  education: string;
  expertise: string;
  interests: string;
  created_at: Date;
  created_by: string;
  updated_at: Date;
  updated_by: string;
  cv_file_url: string;
  bank_account: string;
  phone_number: string;
  date_of_birth: Date;
  marital_status: string;
  address_id_card: string;
  address_domicile: string;
  insurance_number: string;
  url_social_media: URLSocialMedia[];
  url_profile_picture: string;
  bpjs_ketenagakerjaan: string;
  insurance_institution: string;
}

export interface Job {
  nik: string;
  job_id: string;
  job_name: string;
  join_date: Date;
  department_id: string;
  department_name: string;
}

export interface Outlet {
  brand_id: string;
  group_id: string;
  outlet_id: string;
  brand_name: string;
  group_name: string;
  outlet_name: string;
}

export interface URLSocialMedia {
  url: string;
  platform: string;
  usernames: string;
}

export interface FilterModel {
  filter: Filter;
  limit: number;
  page: number;
  order: string;
  sort: string;
}

export interface Filter {
  set_guid: boolean;
  guid: string;
  set_fullname: boolean;
  fullname: string;
  set_nickname: boolean;
  nickname: string;
  set_gender: boolean;
  gender: string;
  set_marital: boolean;
  marital: string;
  set_education: boolean;
  education: string;
  set_join_date: boolean;
  join_date: string;
  set_nik: boolean;
  nik: string;
  set_id_card: boolean;
  id_card: string;
  set_email: boolean;
  email: string;
  set_phone_number: boolean;
  phone_number: string;
  set_job_id: boolean;
  job_id: string;
  set_department_id: boolean;
  department_id: string;
  set_group_id: boolean;
  group_id: string;
  set_brand_id: boolean;
  brand_id: string;
  set_status: boolean;
  status: string;
}

export type FilterQueryResponse = Response<Array<EmployeeModel>>