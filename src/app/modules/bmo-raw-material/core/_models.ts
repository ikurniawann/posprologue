import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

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
  set_code_category?: boolean
  code_category?: string
  set_name?: boolean
  name?: string
  set_description?: boolean
  description?: string
  set_order_number?: boolean
  order_number?: number
}

export type BomRawMaterialResponse = BaseResponse<BmoRawMaterial[]>
export type BomRawMaterialDetailResponse = BaseResponse<BmoRawMaterial>

export const initialFilter: BaseRequest<FilterBmoRawMaterial> = {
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
