import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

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
export type StoreRequestApproval = {
  id?: string
  user?: User
  outlet?: Outlet
  status?: string
  remarks?: string
  created_at?: Date
  activity_type?: string
  user_requester?: Outlet
  reference_document?: string
  request_value_data?: StoreRequestData
}

export type Outlet = {
  id?: string
  name?: string
}

export type StoreRequestData = {
  guid?: string
  pic_id?: string
  po_date?: Date
  remarks?: string
  pic_name?: string
  subtotal?: number
  outlet_id?: string
  po_number?: string
  po_status?: string
  total_tax?: number
  created_at?: Date
  created_by?: string
  po_details?: Array<StoreRequestDetail>
  updated_at?: null
  updated_by?: null
  grand_total?: number
  outlet_name?: string
  supplier_id?: string
  down_payment?: number
  supplier_name?: string
  total_quantity?: number
  due_date_receive?: Date
  total_outstanding_quantity?: number
}

export type StoreRequestDetail = {
  guid?: string
  purchase_order_id?: string
  raw_material_id?: string
  raw_material_name?: string
  unit_large_id?: string
  unit_large_name?: string
  unit_type?: string
  conversion?: number
  quantity?: number
  price?: number
  tax?: number
  total_tax?: number
  subtotal?: number
  grand_total?: number
  outstanding_quantity?: number
  created_at?: Date
  created_by?: string
  updated_at?: Date | null
  updated_by?: null | string
}

export type User = {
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
    activity_type: 'Raw Material - Store Request',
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