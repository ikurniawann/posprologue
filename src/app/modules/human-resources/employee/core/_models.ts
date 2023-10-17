import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { Response, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface Employee {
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
  cv_file_url?: string;
  bank_account?: string;
  phone_number?: string;
  date_of_birth?: string;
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
  nik: string;
  job_id: string;
  job_name: string;
  join_date: string;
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

export interface FilterEmployee {
  set_guid?: boolean;
  guid?: string;
  set_fullname?: boolean;
  fullname?: string;
  set_nickname?: boolean;
  nickname?: string;
  set_gender?: boolean;
  gender?: string;
  set_marital?: boolean;
  marital?: string;
  set_education?: boolean;
  education?: string;
  set_join_date?: boolean;
  join_date?: string;
  set_nik?: boolean;
  nik?: string;
  set_id_card?: boolean;
  id_card?: string;
  set_email?: boolean;
  email?: string;
  set_phone_number?: boolean;
  phone_number?: string;
  set_job_id?: boolean;
  job_id?: string;
  job_name?: string;
  set_department_id?: boolean;
  department_id?: string;
  set_group_id?: boolean;
  group_id?: string;
  set_brand_id?: boolean;
  brand_id?: string;
  set_status?: boolean;
  status?: string;
}

export type EmployeeQueryResponse = BaseResponse<Array<Employee>>

export const IEmployeeDummyState: Employee[] = [
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  },
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  },
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  },
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  },
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  },
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  },
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  },
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  },
  {
    job: {
      nik: '2000010101',
      job_id: 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265',
      job_name: 'Job 1',
      join_date: '2000-01-01',
      department_id: '089831a9-384c-423d-97ff-0ea3b3dd63b2',
      department_name: 'Department 1'
    },
    guid: '63ef9b13-ad48-45c6-b227-9fcdd04b15de',
    npwp: '123456789012345',
    email: 'jhon@gmail.com',
    gender: 'Laki-laki',
    outlet: {
      brand_id: 'e851b05d-0a11-442c-9c90-0821bc42f012',
      group_id: '33c9f220-af1b-47cf-b0ae-d02da4b23c77',
      outlet_id: '67acde85-e1d1-49ba-92a0-44cafa32ffbf',
      brand_name: 'Spa Alaya',
      group_name: 'Alaya',
      outlet_name: 'Spa Alaya Sudirman'
    },
    skills: [
      'hardware',
      'software'
    ],
    status: 'active',
    id_card: '32000101900001',
    about_me: 'Hallo world',
    fullname: 'Jhon Doe',
    nickname: 'Jhon',
    bank_name: 'BCA',
    education: 'Sarjana',
    expertise: '',
    interests: 'memancing',
    cv_file_url: '',
    bank_account: '3245678',
    phone_number: '08111222333',
    date_of_birth: '1990-01-01',
    marital_status: 'Kawin',
    address_id_card: 'Jl.Bandung No.10',
    address_domicile: 'Jl.Jakarta No.10',
    insurance_number: '123456789',
    url_social_media: [
      {
        url: 'http://instagram.com/asep.insta',
        platform: 'instagram',
        usernames: ''
      },
      {
        url: 'http://tiktok.com/asep.tiktok',
        platform: 'tiktok',
        usernames: ''
      }
    ],
    url_profile_picture: toAbsoluteUrl('/media/avatars/300-1.jpg'),
    bpjs_ketenagakerjaan: '123456789',
    insurance_institution: 'BJPS'
  }
]

export const initialFilter: BaseRequest<FilterEmployee> = {
  filter: {
    set_guid: false,
    guid: "",
    set_fullname: false,
    fullname: "",
    set_nickname: false,
    nickname: "",
    set_gender: false,
    gender: "Laki-laki",
    set_marital: false,
    marital: "Kawin",
    set_education: false,
    education: "SMA",
    set_join_date: false,
    join_date: "",
    set_nik: false,
    nik: "",
    set_id_card: false,
    id_card: "",
    set_email: false,
    email: "",
    set_phone_number: false,
    phone_number: "",
    set_job_id: false,
    job_id: "",
    job_name: "",
    set_department_id: false,
    department_id: "",
    set_group_id: false,
    group_id: "",
    set_brand_id: false,
    brand_id: "",
    set_status: false,
    status: ""
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
