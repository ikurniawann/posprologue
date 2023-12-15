import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterProductCategory = {
  set_code_category?: boolean
  code_category?: string
  set_name?: boolean
  name?: string
  set_description?: boolean
  description?: string
  set_order_number?: boolean
  order_number?: number
}

export type ProductCategory = {
  id?: string
  name?: string
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
  description?: string
  order_number?: number
  code_category?: string
  image_thumbnail_url?: string
}

export type ProductQueryResponse = BaseResponse<Array<ProductCategory>>

export const initialProduct: ProductCategory = {
  name: 'Category A',
  code_category: 'CA',
  description: '',
  image_thumbnail_url: 'https://placehold.co/500',
}

export const initialFilter: BaseRequest<FilterProductCategory> = {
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

export const allCategory: ProductCategory = {
  id: '',
  name: 'All Category',
  description: 'all',
  order_number: 1,
  code_category: '',
  image_thumbnail_url: 'https://cdn-icons-png.flaticon.com/512/5110/5110754.png'
}
