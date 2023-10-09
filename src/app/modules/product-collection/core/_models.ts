import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterProductCollection = {
  set_code_collection?: boolean
  code_collection?: string
  set_name?: boolean
  name?: string
  set_description?: boolean
  description?: string
  set_order_number?: boolean
  order_number?: number
}

export type ProductCollection = {
  id?: string
  name?: string
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
  description?: string
  order_number?: number
  code_collection?: string
  image_thumbnail_url?: string
}

export type ProductQueryResponse = BaseResponse<Array<ProductCollection>>

export const initialProduct: ProductCollection = {
  name: 'Collection A',
  code_collection: 'CA',
  description: '',
  image_thumbnail_url: 'https://placehold.co/500',
}

export const initialFilter: BaseRequest<FilterProductCollection> = {
  filter: {
    set_code_collection: false,
    code_collection: '',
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
