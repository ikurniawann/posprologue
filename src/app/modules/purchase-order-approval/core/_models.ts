import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {PoDetail} from '../../purchase-order/core/_models'

const dummyData = [
  {
    po_number: '12345',
    outlet: {
      name: 'Outlet Bandung',
    },
    supplier: {
      name: 'Pasar',
    },
    pic: 'Banu Rusman',
    created_at: '2023-12-01 00:00:00',
    grand_total: 1000000,
    status: 'waiting for approval',
  },
]

export type PurchaseOrderDummy = {
  po_number: string
  outlet: PurchaseOrderOutletDummy
  supplier: PurchaseOrderSupplierDummy
  pic: string
  created_at: string
  grand_total: number
  status: string
}

export type PurchaseOrderOutletDummy = {
  name: string
}

export type PurchaseOrderSupplierDummy = {
  name: string
}

// Filter PO Approval
export type FilterPoApproval = {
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
export type PurchaseOrderApproval = {
  id?: string
  user?: User
  outlet?: Outlet
  status?: string
  remarks?: string
  created_at?: Date
  activity_type?: string
  user_requester?: Outlet
  reference_document?: string
  request_value_data?: PurchaseOrderData
}

export type Outlet = {
  id?: string
  name?: string
}

export type PurchaseOrderData = {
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
  po_details?: Array<PoDetail>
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

export type User = {
  id?: string
  name?: string
  job_title?: string
}

export type ListPurchaseOrderApprovalResponse = BaseResponse<Array<PurchaseOrderApproval>>
export type PurchaseOrderApprovalResponse = BaseResponse<PurchaseOrderApproval>
export type ApproveOrderResponse = BaseResponse<any>

const initialFilterPoApproval: BaseRequest<FilterPoApproval> = {
  filter: {
    set_outlet_id: false,
    outlet_id: '',
    set_activity_type: false,
    activity_type: '',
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

export {initialFilterPoApproval}
