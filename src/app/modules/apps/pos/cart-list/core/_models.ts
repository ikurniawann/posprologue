import {ID, Response} from '../../../../../../_metronic/helpers'
export type Cart = {
  id?: ID
  product_id?: string
  qty?: number
  product_price?: number
  cart_product_name?: string
}

export type UsersQueryResponse = Response<Array<Cart>>
