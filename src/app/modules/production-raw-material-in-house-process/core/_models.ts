import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterSupplier = {
  set_name?: boolean
  name?: string
  set_address?: boolean
  address?: string
  set_code_supplier?: boolean
  code_supplier?: string
  set_phone_number?: boolean
  phone_number?: string
}

// Supplier
export type Supplier = {
  guid?: string
  code_supplier?: string
  name?: string
  address?: string
  email?: null
  phone_number?: null
  long?: null
  lat?: null
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
}

export interface FilterEmployee {
  set_guid?: boolean
  guid?: string
  set_fullname?: boolean
  fullname?: string
  set_nickname?: boolean
  nickname?: string
  set_gender?: boolean
  gender?: string
  set_marital?: boolean
  marital?: string
  set_education?: boolean
  education?: string
  set_join_date?: boolean
  join_date?: string
  set_nik?: boolean
  nik?: string
  set_id_card?: boolean
  id_card?: string
  set_email?: boolean
  email?: string
  set_phone_number?: boolean
  phone_number?: string
  set_job_id?: boolean
  job_id?: Array<string>
  job_name?: string
  set_department_id?: boolean
  department_id?: string
  set_group_id?: boolean
  group_id?: string
  set_brand_id?: boolean
  brand_id?: string
  set_status?: boolean
  status?: string
  set_outlet_id?: boolean
  outlet_id?: string
  set_is_perbantuan?: boolean
  is_perbantuan?: boolean
  set_perbantuan_outlet_id?: boolean
  perbantuan_outlet_id?: string
}

export interface Employee {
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
  cv_file_url?: string
  bank_account?: string
  phone_number?: string
  date_of_birth?: string
  marital_status?: string
  address_id_card?: string
  address_domicile?: string
  insurance_number?: string
  url_social_media?: URLSocialMedia[]
  url_profile_picture?: string
  bpjs_ketenagakerjaan?: string
  insurance_institution?: string
}

interface Job {
  nik: string
  job_id: string
  job_name: string
  join_date: string
  department_id: string
  department_name: string
}

interface Outlet {
  brand_id: string
  sub_brand_id: string
  group_id: string
  outlet_id: string
  brand_name: string
  sub_brand_name: string
  group_name: string
  outlet_name: string
}

interface URLSocialMedia {
  url: string
  platform: string
  usernames: string
}

export type FilterRawMaterial = {
  set_sku?: boolean
  sku?: string
  set_barcode?: boolean
  barcode?: string
  set_name?: boolean
  name?: string
  set_small_unit?: boolean
  small_unit?: string
  set_large_unit?: boolean
  large_unit?: string
  set_description?: boolean
  description?: string
  set_status_raw_material?: boolean
  status_raw_material?: string[]
  set_category_id?: boolean
  category_id?: string[]
}

export type RawMaterial = {
  sku?: string
  guid?: string
  name?: string
  weight?: string
  barcode?: string
  conversion?: number
  created_at?: string
  created_by?: string
  updated_at?: string
  updated_by?: string
  category_id?: string
  description?: string
  order_number?: number
  category_data?: Category
  large_unit_id?: string
  small_unit_id?: string
  image_thumbnail?: string
  large_unit_name?: string
  small_unit_name?: string
  status_raw_material?: string
  coa?: Coa
  price?: number
}

type Category = {
  guid?: string
  name?: string
  created_at?: string
  created_by?: string
  updated_at?: string
  updated_by?: string
  description?: string
  order_number?: number
  code_category?: string
}

type Coa = {
  id?: string
  account_code?: string
  account_name?: string
}
export interface InHousePayload {
  production_raw_material_in_house_detail_id: string
  production_raw_material_in_house_id: string
  outlet_id: string
  outlet_name: string
  raw_material_id: string
  raw_material_name: string
  unit_large_id: string
  unit_large_name: string
  unit_type: string
  conversion: number
  target_qty: number
  actual_qty: number
  outstanding_qty: number
  total_cost_custom: number
  process: InHouseProcess[]
  remarks: string
}
export interface InHouseProcess {
  process_id: string
  process_name: string
  pic_processing_id: string
  pic_processing_name: string
  supplier_id: string
  supplier_name: string
  start_date: string
  due_date: string
  duration: number
  status_process: string
  bom: BillOfMaterial[]
  overhead: Overhead[]
}

export interface BillOfMaterial {
  raw_material_id: string
  raw_material_name: string
  unit_large_id: string
  unit_large_name: string
  unit_type: string
  conversion: number
  raw_material_price: number
  qty_requirement: number
  qty_outstanding: number
  qty_sent: number
}

export interface Overhead {
  overhead_id: string
  overhead_name: string
  overhead_cost_perqty: number
  total_overhead_cost: number
}

export type FilterProductionRawMaterialInHouseProcess = {
  set_code_category?: boolean
  code_category?: string
  set_name?: boolean
  name?: string
  set_description?: boolean
  description?: string
  set_order_number?: boolean
  order_number?: number
}

export const initialFilter: BaseRequest<FilterProductionRawMaterialInHouseProcess> = {
  filter: {
    set_code_category: false,
    code_category: '',
    set_name: false,
    name: '',
    set_description: false,
    description: '',
    set_order_number: false,
    order_number: 0,
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export interface InHouse {
  guid: string
  unit_type: string
  actual_qty: number
  conversion: number
  created_at: string
  created_by: string
  process_id: string
  target_qty: number
  total_cost: number
  updated_at: string
  updated_by: string
  process_name: string
  actual_amount: number
  target_amount: number
  unit_large_id: string
  total_cost_bom: number
  outstanding_qty: number
  raw_material_id: string
  unit_large_name: string
  raw_material_name: string
  total_cost_custom: number
  outstanding_amount: number
  total_cost_overhead: number
  id_production_raw_material_in_house: string
}

export type InHouseReponse = BaseResponse<InHouse>
export type InHouseProcessAddRequest = InHousePayload
export type SupplierResponse = BaseResponse<Array<Supplier>>
export type EmployeeQueryResponse = BaseResponse<Array<Employee>>
export type RawMaterialQueryResponse = BaseResponse<Array<RawMaterial>>
