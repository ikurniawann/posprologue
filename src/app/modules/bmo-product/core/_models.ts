import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type BmoProduct = {
  hpp?: number
  guid?: string
  created_at?: Date
  created_by?: string
  hpp_before?: number
  product_id?: string
  updated_at?: null
  updated_by?: null
  variant_sku?: string
  product_name?: string
  variant_name?: string
  product_bom_details?: ProductBOMDetail[]
  product_variant_id?: string
  product_variant_sku?: string
  product_variant_name?: string
  status?: string
}

export type ProductBOMDetail = {
  guid?: string
  quantity?: number
  unit_type?: string
  conversion?: number
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
  unit_large_id?: string
  id_product_bom?: string
  raw_material_id?: string
  unit_large_name?: string
  raw_material_price?: number
  raw_material_name?: string
}

export type FilterBmoProduct = {
  set_product_name?: boolean
  product_name?: string
  set_product_sku?: boolean
  product_sku?: string
  set_oulet_id?: boolean
  outlet_id?: string
}

export type BomProductResponse = BaseResponse<BmoProduct[]>
export type BomProductDetailResponse = BaseResponse<BmoProduct>

export const initialFilter: BaseRequest<FilterBmoProduct> = {
  filter: {
    set_product_name: false,
    product_name: '',
    set_product_sku: false,
    product_sku: '',
    set_oulet_id: false,
    outlet_id: '',
  },
  limit: 10,
  page: 1,
  order: 'id',
  sort: 'DESC',
}
