import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterStoreRequest = {
  set_guid?: boolean
  guid?: string
  set_transfer_number?: boolean
  transfer_number?: string
  set_outlet_request_guid?: boolean
  outlet_request_guid?: string
  set_pic_request_guid?: boolean
  pic_request_guid?: string
  set_outlet_source_guid?: boolean
  outlet_source_guid?: string
  set_pic_source_guid?: boolean
  pic_source_guid?: string
  set_outlet_destination_guid?: boolean
  outlet_destination_guid?: string
  set_pic_destination_guid?: boolean
  pic_destination_guid?: string
  set_request_start_date?: boolean
  request_start_date?: string | null
  set_request_end_date?: boolean
  request_end_date?: string | null
  set_transfer_start_date?: boolean
  transfer_start_date?: string | null
  set_transfer_end_date?: boolean
  transfer_end_date?: string | null
  set_receive_start_date?: boolean
  receive_start_date?: string | null
  set_receive_end_date?: boolean
  receive_end_date?: string | null
  set_status_transfer?: boolean
  status_transfer?: string[]
  set_remark?: boolean
  remark?: string
}

export type StoreRequest = {
  guid?: string
  remark?: string
  subtotal?: number
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
  request_date?: Date
  pic_source_id?: string
  received_date?: Date
  transfer_date?: Date
  pic_request_id?: string
  pic_source_name?: string
  status_transfer?: string
  transfer_number?: string
  outlet_source_id?: string
  pic_request_name?: string
  outlet_request_id?: string
  outlet_source_name?: string
  pic_destination_id?: string
  outlet_request_name?: string
  pic_destination_name?: string
  outlet_destination_id?: string
  outlet_destination_name?: string
}

export type StoreRequestDetail = {
  guid?: string
  transfer_number?: string
  outlet_request_id?: string
  outlet_request_name?: string
  pic_request_id?: string
  pic_request_name?: string
  outlet_source_id?: string
  outlet_source_name?: string
  pic_source_id?: string
  pic_source_name?: string
  outlet_destination_id?: string
  outlet_destination_name?: string
  pic_destination_id?: string
  pic_destination_name?: string
  request_date?: Date
  transfer_date?: Date
  received_date?: null
  subtotal?: number
  status_transfer?: string
  remark?: string
  detail?: Detail[]
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type Detail = {
  transfer_detail_guid?: string
  transfer_id?: string
  raw_material_id?: string
  raw_material_name?: string
  unit_id?: string
  unit_name?: string
  unit_type?: string
  conversion?: number
  price?: number
  request?: number
  subtotal_request?: number
  transfer?: number
  subtotal_transfer?: number
  receive?: number
  subtotal_receive?: number
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type FilterRawMaterialPriceHasMapping = {
  outlet_id?: string
  set_has_price?: boolean
  has_price?: boolean
}

export type RawMaterialPriceHasMapping = {
  guid?: string
  category_id?: string
  category_data?: CategoryData
  sku?: string
  barcode?: string
  name?: string
  small_unit_id?: string
  small_unit_name?: string
  large_unit_id?: string
  large_unit_name?: string
  conversion?: number
  weight?: number
  image_thumbnail?: string
  description?: string
  order_number?: number
  status_raw_material?: string
  price?: number
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type CategoryData = {
  guid?: string
  code_category?: string
  name?: string
  description?: string
  order_number?: number
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type StoreRequestQueryResponse = BaseResponse<Array<StoreRequest>>
export type RawMaterialPriceHasMappingQueryResponse = BaseResponse<
  Array<RawMaterialPriceHasMapping>
>

export const initialFilterRawMaterialPriceHasMapping: BaseRequest<FilterRawMaterialPriceHasMapping> =
  {
    filter: {
      outlet_id: '',
      set_has_price: false,
      has_price: false,
    },
    limit: 10,
    page: 1,
    order: 'created_at',
    sort: 'DESC',
  }

export const initialFilter: BaseRequest<FilterStoreRequest> = {
  filter: {
    set_guid: false,
    guid: '',
    set_transfer_number: false,
    transfer_number: '',
    set_outlet_request_guid: false,
    outlet_request_guid: '',
    set_pic_request_guid: false,
    pic_request_guid: '',
    set_outlet_source_guid: false,
    outlet_source_guid: '',
    set_pic_source_guid: false,
    pic_source_guid: '',
    set_outlet_destination_guid: false,
    outlet_destination_guid: '',
    set_pic_destination_guid: false,
    pic_destination_guid: '',
    set_request_start_date: false,
    request_start_date: null,
    set_request_end_date: false,
    request_end_date: null,
    set_transfer_start_date: false,
    transfer_start_date: null,
    set_transfer_end_date: false,
    transfer_end_date: null,
    set_receive_start_date: false,
    receive_start_date: null,
    set_receive_end_date: false,
    receive_end_date: null,
    set_status_transfer: false,
    status_transfer: [],
    // status_transfer: ['Draft Request', 'Waiting for Approval', 'Rejected', 'Approved', 'Finished'],
    set_remark: false,
    remark: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
