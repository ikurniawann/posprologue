import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterProductModifier = {
  set_name?: boolean
  name_value?: string
  set_active?: boolean
  active_value?: boolean
}

export type ProductModifier = {
  id?: string
  name?: string
  active?: boolean
  is_active?: boolean
  created_at?: string
  created_by?: string
  updated_at?: string | null
  updated_by?: string | null
  modifier_detail?: ProductModifierDetail[]
}

type ProductModifierDetail = {
  modifier_detail_id?: string
  modifier_id?: string
  name?: string
  sell_price?: number
  minimum_quantity?: number
  maximum_quantity?: number
  is_sold_out: boolean
  status: boolean
  created_at: string
  created_by: string
  updated_at: string
  updated_by: string
}

export type ProductQueryResponse = BaseResponse<Array<ProductModifier>>

export const initialProduct: ProductModifier = {
  id: "d518b8e2-7207-4b69-8756-82a0e6986f47",
  name: "Esspresso",
  active: true,
  created_at: "2024-05-15T04:43:05.404885",
  created_by: "System",
  updated_at: null,
  updated_by: null
}

export const initialFilter: BaseRequest<FilterProductModifier> = {
  filter: {
    set_name: false,
    name_value: "",
    set_active: false,
    active_value: true
  },
  limit: 10,
  page: 1,
  order: "created_at",
  sort: "DESC"
}
