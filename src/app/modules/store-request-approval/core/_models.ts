import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterStoreRequestApproval = {
  set_outlet_id?: boolean
  outlet_id?: string
  set_activity_type?: boolean
  activity_type?: string
  set_user_requester_name?: boolean
  requester_name?: string
  set_status?: boolean
  status?: string
  set_created_at_range?: boolean
  created_at_from?: string
  created_at_to?: string
  set_reference_document?: boolean
  reference_document?: string
}

// PO Request Approval
export interface StoreRequestApproval {
  id?: string
  user?: User
  outlet?: Outlet
  activity_type?: string
  request_value_data?: RequestValueData
  user_requester?: Outlet
  reference_document?: string
  remarks?: string
  upload_file_url?: string
  status?: string
  created_at?: Date
}

export interface Outlet {
  id?: string
  name?: string
}

export interface RequestValueData {
  guid?: string
  store_request_number?: string
  outlet_id?: string
  outlet_name?: string
  pic_request_id?: string
  pic_request_name?: string
  request_date?: Date
  transfer_date?: null
  received_date?: null
  subtotal?: number
  status_store_request?: string
  remark?: string
  upload_file_url?: string
  detail?: Detail[]
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
  stock_opname_date?: string
}

export interface Detail {
  store_request_detail_guid?: string
  store_request_id?: string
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
  updated_at?: null
  updated_by?: null
  qty_before?: number
  qty_after?: number
  qty_difference?: number
}

export interface User {
  id?: string
  name?: string
  job_title?: string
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

export type ListStoreRequestApprovalResponse = BaseResponse<Array<StoreRequestApproval>>
export type StoreRequestApprovalResponse = BaseResponse<StoreRequestApproval>
export type ApproveOrderResponse = BaseResponse<any>
export type RawMaterialPriceHasMappingQueryResponse = BaseResponse<
  Array<RawMaterialPriceHasMapping>
>

const initialFilter: BaseRequest<FilterStoreRequestApproval> = {
  filter: {
    set_outlet_id: false,
    outlet_id: '',
    set_activity_type: true,
    activity_type: 'Store Request',
    set_user_requester_name: false,
    requester_name: '',
    set_status: false,
    status: '',
    set_created_at_range: false,
    created_at_from: '0001-01-01T00:00:00Z',
    created_at_to: '0001-01-01T00:00:00Z',
    set_reference_document: false,
    reference_document: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export {initialFilter}
