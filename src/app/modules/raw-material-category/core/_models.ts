import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterRawMaterialCategory = {
  set_code_category?: boolean
  code_category?: string
  set_name?: boolean
  name?: string
  set_description?: boolean
  description?: string
}

export type RawMaterialCategory = {
  guid?: string
  code_category?: string
  name?: string
  description?: string
  order_number?: number
  created_at?: string
  created_by?: string
  updated_at?: string
  updated_by?: string
}

export type RawMaterialCategoryQueryResponse = BaseResponse<Array<RawMaterialCategory>>

export const initialFilter: BaseRequest<FilterRawMaterialCategory> = {
  filter: {
    set_code_category: false,
    code_category: '',
    set_name: false,
    name: '',
    set_description: false,
    description: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
