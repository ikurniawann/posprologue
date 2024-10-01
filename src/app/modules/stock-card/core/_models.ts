import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

export interface StockCard {
  tanggal?: Date
  outlet_id?: string
  outlet_name?: string
  raw_material_id?: string
  raw_material_name?: string
  category_name?: string
  saldo_awal?: number
  in?: number
  out?: number
  saldo_akhir?: number
  small_unit_name?: string
}

export interface FilterStockCard {
  view_type?: string
  set_outlet_id?: boolean
  outlet_id?: string
  set_raw_material_id?: boolean
  raw_material_id?: string
  set_month?: boolean
  month?: number
  set_year?: boolean
  year?: number
}

export type StockCardQueryResponse = BaseResponse<Array<StockCard>>

export const initialFilter: FilterStockCard = {
  view_type: 'Stock Card',
  set_outlet_id: false,
  outlet_id: '',
  set_raw_material_id: false,
  raw_material_id: '',
  set_month: false,
  month: 0,
  set_year: false,
  year: 0,
}
