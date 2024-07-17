import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type BmoRawMaterial = {
  hpp?: number
  guid?: null
  name?: string
  status?: string
  created_at?: null
  created_by?: null
  hpp_before?: number
  updated_at?: null
  updated_by?: null
  raw_material_id?: string
  raw_material_bom_details?: any[]
}

export type FilterBmoRawMaterial = {
  set_raw_material_name?: boolean
  raw_material_name?: string
  set_raw_material_sku?: boolean
  raw_material_sku?: string
  set_outlet_id?: boolean
  outlet_id?: string
}

export type BomRawMaterialResponse = BaseResponse<BmoRawMaterial[]>
export type BomRawMaterialDetailResponse = BaseResponse<BmoRawMaterial>

export const initialFilter: BaseRequest<FilterBmoRawMaterial> = {
  filter: {
    set_raw_material_name: false,
    raw_material_name: '',
    set_raw_material_sku: false,
    raw_material_sku: '',
    set_outlet_id: false,
    outlet_id: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
