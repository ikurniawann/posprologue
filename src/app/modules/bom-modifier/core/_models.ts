import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type ModifierBom = {
  guid?: string
  name?: string
  guid_modifier_detail?: string
  sub_modifier?: string
  hpp?: number
  status?: string
}

export type ModifierBomDetail = {
  name?: string
  images?: null
  status?: boolean
  created_at?: Date
  created_by?: string
  sell_price?: number
  updated_at?: Date
  updated_by?: string
  description?: null
  is_sold_out?: boolean
  modifier_id?: string
  maximum_quantity?: number
  minimum_quantity?: number
  modifier_detail_id?: string
}

export type FilterModifierBom = {
  set_modifier_id?: boolean
  modifier_id?: string
  set_modifier_name?: boolean
  modifier_name?: string
  set_modifier_detail_id?: boolean
  modifier_detail_id?: string
  set_modifier_detail_name?: boolean
  modifier_detail_name?: string
}

export type ModifierBomResponse = BaseResponse<ModifierBom[]>
export type ModifierBomDetailResponse = BaseResponse<ModifierBom>

export const initialFilter: BaseRequest<FilterModifierBom> = {
  filter: {
    set_modifier_id: false,
    modifier_id: '',
    set_modifier_name: false,
    modifier_name: '',
    set_modifier_detail_id: false,
    modifier_detail_id: '',
    set_modifier_detail_name: false,
    modifier_detail_name: '',
  },
  limit: 10,
  page: 1,
  order: 'id',
  sort: 'DESC',
}
