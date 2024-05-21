import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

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

export type Category = {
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

export type Coa = {
  id?: string
  account_code?: string
  account_name?: string
}

export type FilterRawMaterialUnit = {
  set_name?: boolean
  name?: string
}

export type RawMaterialUnit = {
  guid?: string
  name?: string
  created_at?: string
  created_by?: string
  updated_at?: string
  updated_by?: string
}

export type RawMaterialQueryResponse = BaseResponse<Array<RawMaterial>>

export type RawMaterialUnitQueryResponse = BaseResponse<Array<RawMaterialUnit>>

export const initialFilter: BaseRequest<FilterRawMaterial> = {
  filter: {
    set_sku: false,
    sku: '',
    set_barcode: false,
    barcode: '',
    set_name: false,
    name: '',
    set_small_unit: false,
    small_unit: '',
    set_large_unit: false,
    large_unit: '',
    set_description: false,
    description: '',
    set_status_raw_material: false,
    status_raw_material: ['active', 'non-active'],
  },
  limit: 10,
  page: 1,
  order: 'order_number',
  sort: 'ASC',
}

export const initialFilterUnit: BaseRequest<FilterRawMaterialUnit> = {
  filter: {
    set_name: false,
    name: '',
  },
  limit: 10,
  page: 1,
  order: 'name',
  sort: 'DESC',
}
