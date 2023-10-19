import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type ProductPrice = {
  id?: string
  hpp?: number
  price?: number
  discount?: number
  outlet_id?: string
  created_at?: Date
  created_by?: string
  hpp_before?: number
  sell_price?: number
  updated_at?: Date
  updated_by?: string
  price_before?: number
  discount_type?: string
  minimal_stock?: number
  product_variant_sku?: string
  qty?: number
}

export type FilterProductPrice = {
  set_product_variant_sku?: boolean
  product_variant_sku?: string
  set_outlet_id?: boolean
  outlet_id?: string
}

export const initialFilter: BaseRequest<FilterProductPrice> = {
  filter: {
    set_product_variant_sku: false,
    product_variant_sku: '',
    set_outlet_id: false,
    outlet_id: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
