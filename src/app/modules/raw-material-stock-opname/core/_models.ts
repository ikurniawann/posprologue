import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

export type FilterRawMaterialStockOpname = {
  set_stock_opname_number?: boolean
  stock_opname_number?: string
  set_outlet_id?: boolean
  outlet_id?: string
  set_raw_material_id?: boolean
  raw_material_id?: string
  set_created_at?: boolean
  created_at_from?: string
  created_at_to?: string
  set_created_by?: boolean
  created_by_guid?: string
  created_by?: string
  set_stock_opname_status?: boolean
  stock_opname_status?: string[]
  set_remark?: boolean
  remark?: string
}

export type FilterRawMaterialStockOpnameDetail = {
  set_stock_opname_id?: boolean
  stock_opname_id?: string
  set_stock_opname_number?: boolean
  stock_opname_number?: string
  set_raw_material_id?: boolean
  raw_material_id?: string
  set_raw_material_name?: boolean
  raw_material_name?: string
  set_reason?: boolean
  reason?: string
  upload_file_url?: string
}

export type RawMaterialStockOpname = {
  guid?: string
  detail?: RawMaterialStockOpnameDetail[]
  remark?: string
  outlet_id?: string
  created_at?: string
  created_by?: string
  updated_at?: string | null
  updated_by?: string | null
  outlet_name?: string
  stock_opname_date?: string
  total_amount_after?: number
  stock_opname_number?: string
  stock_opname_status?: string
  total_amount_before?: number
  total_amount_difference?: number
  upload_file_url?: string
}

export type RawMaterialStockOpnameDetail = {
  guid?: string
  price?: number
  reason?: string
  qty_after?: number
  qty_conversion?: number
  unit_id?: string
  unit_name?: string
  unit_type?: string
  unit_id_selected?: string
  unit_name_selected?: string
  unit_type_selected?: string
  conversion?: number
  created_at?: string
  created_by?: string
  qty_before?: number
  updated_at?: string | null
  updated_by?: string | null
  amount_after?: number
  amount_before?: number
  qty_difference?: number
  raw_material_id?: string
  stock_opname_id?: string
  amount_difference?: number
  raw_material_name?: string
  stock_opname_detail_guid?: string
  sku?: string
  raw_material_category?: string
  raw_category_name?: string
  unit_wording?: string
  small_unit_name?: string
  large_unit_name?: string
}

export type RawMaterialQueryResponse = BaseResponse<Array<RawMaterialStockOpname>>

export const initialRawMaterialStockOpname: RawMaterialStockOpname = {
  guid: '36c532f5-0a38-4ffc-a75b-fb5015c7d0f1',
  detail: [
    {
      price: 3200,
      reason: 'reason 1',
      unit_id: '12cc2a64-fb8e-42fc-98b5-2d9a81a2b849',
      qty_after: 10,
      unit_name: 'Dus',
      unit_type: 'small',
      conversion: 100,
      created_at: '2023-11-16T17:46:29.52422',
      created_by: 'temporary by system',
      qty_before: 20,
      updated_at: null,
      updated_by: null,
      amount_after: 32000,
      amount_before: 64000,
      qty_difference: 10,
      raw_material_id: 'a4311f07-549f-454d-9353-da09ef4269c8',
      stock_opname_id: '36c532f5-0a38-4ffc-a75b-fb5015c7d0f1',
      amount_difference: -32000,
      raw_material_name: 'Raw Material 2',
      stock_opname_detail_guid: 'afef9134-7aaa-4b7d-9f2f-bafa15977b91',
    },
    {
      price: 16123.08,
      reason: 'reason 2',
      unit_id: '12cc2a64-fb8e-42fc-98b5-2d9a81a2b849',
      qty_after: 100,
      unit_name: 'Dus',
      unit_type: 'Large',
      conversion: 100,
      created_at: '2023-11-16T17:46:29.52422',
      created_by: 'temporary by system',
      qty_before: 50,
      updated_at: null,
      updated_by: null,
      amount_after: 1612308,
      amount_before: 806154,
      qty_difference: 50,
      raw_material_id: 'f9568831-eefc-483c-9729-3f5818c86c59',
      stock_opname_id: '36c532f5-0a38-4ffc-a75b-fb5015c7d0f1',
      amount_difference: 806154,
      raw_material_name: 'Raw Material 1',
      stock_opname_detail_guid: '9a2c7204-8539-40dd-9075-0b620248df26',
    },
  ],
  remark: 'Remark Test',
  outlet_id: '519d2dd4-617b-400d-96fd-9969b20157eb',
  created_at: '2023-11-16T17:46:29.52422',
  created_by: 'temporary by system',
  updated_at: null,
  updated_by: null,
  outlet_name: 'Alaya Headquarters (HQ)',
  stock_opname_date: '2023-11-13T00:00:00',
  total_amount_after: 1644308,
  stock_opname_number: 'RSO-17-16112023-1',
  stock_opname_status: 'Draft',
  total_amount_before: 870154,
  total_amount_difference: 774154,
}

export const initialFilter: BaseRequest<FilterRawMaterialStockOpname> = {
  filter: {
    set_stock_opname_number: false,
    stock_opname_number: '',
    set_outlet_id: false,
    outlet_id: '',
    set_raw_material_id: false,
    raw_material_id: '',
    set_created_at: true,
    created_at_from: moment().startOf('month').format(moment.HTML5_FMT.DATE),
    created_at_to: moment().endOf('d').format(moment.HTML5_FMT.DATE),
    set_created_by: false,
    created_by_guid: '',
    created_by: '',
    set_stock_opname_status: false,
    stock_opname_status: [],
    set_remark: false,
    remark: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export const initialFilterDetail: BaseRequest<FilterRawMaterialStockOpnameDetail> = {
  filter: {
    set_stock_opname_id: false,
    stock_opname_id: '',
    set_stock_opname_number: false,
    stock_opname_number: '',
    set_raw_material_id: false,
    raw_material_id: '',
    set_raw_material_name: false,
    raw_material_name: '',
    set_reason: false,
    reason: '',
  },
  limit: 10000,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
