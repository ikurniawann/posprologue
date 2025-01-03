import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterRawMaterialStock = {
  outlet_id?: string
  outlet_name?: string
  set_has_stock?: boolean
  has_stock?: boolean
  set_name?: boolean
  name?: string
  set_sku?: boolean
  sku?: string
  set_barcode?: boolean
  barcode?: string
  set_category_id?: boolean
  category_id?: any[]
  category_name?: any[]
  set_stock_status?: boolean
  stock_status?: string
  set_has_price?: boolean
  has_price?: boolean
}

export type RawMaterialStock = {
  guid?: string
  category_id?: string
  category_data?: CategoryData
  sku?: string
  barcode?: string
  name?: string
  small_unit_id?: string
  small_unit_name?: string
  large_unit_id?: string
  large_unit_name?: string
  conversion?: number
  weight?: number
  image_thumbnail?: string
  description?: string
  order_number?: number
  status_raw_material?: string
  current_stock?: number
  minimal_stock?: number
  price_before?: number
  price?: number
  stock_status?: string
}

export interface CategoryData {
  guid?: string
  code_category?: string
  name?: string
  description?: string
  order_number?: number
}

export type RawMaterialStockQueryResponse = BaseResponse<Array<RawMaterialStock>>

export const initialFilter: BaseRequest<FilterRawMaterialStock> = {
  filter: {
    outlet_id: '', //Mandatory
    set_has_stock: false,
    has_stock: false,
    set_name: false,
    name: '',
    set_sku: false,
    sku: '',
    set_barcode: false,
    barcode: '',
    set_category_id: false,
    category_id: [],
    set_stock_status: false,
    stock_status: '', // "above minimal" atau "below minimal"
    set_has_price: true,
    has_price: true,
  },
  limit: 1000,
  page: 1,
  order: 'name',
  sort: 'ASC',
}
