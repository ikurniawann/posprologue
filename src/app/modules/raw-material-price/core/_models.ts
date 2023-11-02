import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterRawMaterialPrice = {
  set_outlet_id?: boolean
  outlet_id?: string
  set_raw_material_id?: boolean
  raw_material_id?: string
}

export type RawMaterialPrice = {
  guid?: string
  outlet_id?: string
  outlet_name?: string
  raw_material_id?: string
  raw_material_name?: string
  price_before?: number
  price?: number
  minimal_stock?: number
  created_at?: string
  created_by?: string
  updated_at?: string
  updated_by?: string
}

export type RawMaterialQueryResponse = BaseResponse<Array<RawMaterialPrice>>

export const initialFilter: BaseRequest<FilterRawMaterialPrice> = {
  filter: {
    set_outlet_id: false,
    outlet_id: '',
    set_raw_material_id: false,
    raw_material_id: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}
