import {ID, Response} from '../../../../../_metronic/helpers'
export type Cart = {
  id?: ID
  sku?: string
  product_id?: string
  qty?: number
  discount?: number
  discount_type?: string
  product_price?: number
  price_combination?: any
  cart_product_name?: string
  product?: any
  variant?: any
  remarks?: any
}

export type CalculateCart = {
  total_qty: number
  subtotal: number
  total_discount: number
  total_discount_perc: number
  total_shipping: number
  total_tax: number
  total_service: number
  grand_total: number
}

export type UsersQueryResponse = Response<Array<Cart>>

export const initialCalculateCart: CalculateCart = {
  total_qty: 0,
  subtotal: 0,
  total_discount: 0,
  total_discount_perc: 0,
  total_shipping: 0,
  total_tax: 0,
  total_service: 0,
  grand_total: 0,
}
