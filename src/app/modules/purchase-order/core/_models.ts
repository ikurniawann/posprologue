import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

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
    status: 'draft',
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
  upload_file_url: string
}

export type PurchaseOrderOutletDummy = {
  name: string
}

export type PurchaseOrderSupplierDummy = {
  name: string
}

// Supplier
export type PoSupplier = {
  guid?: string
  code_supplier?: string
  name?: string
  address?: string
  email?: null
  phone_number?: null
  long?: null
  lat?: null
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
}

// Filter
export type FilterPoSupplier = {
  set_name?: boolean
  name?: string
  set_address?: boolean
  address?: string
  set_code_supplier?: boolean
  code_supplier?: string
  set_phone_number?: boolean
  phone_number?: string
}

export type FilterPurchaseOrder = {
  set_po_number?: boolean
  po_number?: string
  set_outlet_id?: boolean
  outlet_id?: string
  set_supplier_id?: boolean
  supplier_id?: string
  set_pic_id?: boolean
  pic_id?: string
  set_due_date_receive?: boolean
  due_date_receive_from?: null
  due_date_receive_to?: null
  set_po_status?: boolean
  status?: any[]
  set_has_outstanding_quantity?: boolean
  has_outstanding_quantity?: boolean
  set_remarks?: boolean
  remarks?: string
  set_po_date?: boolean
  po_date_from?: string | null
  po_date_to?: string | null
}

// Purchase Order
export type PurchaseOrder = {
  guid?: string
  po_number?: string
  outlet_id?: string
  outlet_name?: string
  supplier_id?: string
  supplier_name?: string
  pic_id?: string
  pic_name?: string
  due_date_receive?: Date
  total_quantity?: number
  subtotal?: number
  total_tax?: number
  grand_total?: number
  down_payment?: number
  total_outstanding_quantity?: number
  po_status?: string
  remarks?: null
  po_date?: Date
  po_details?: PoDetail[]
  approval_user_data?: ApprovalUserData[]
  upload_file_url?: string
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
}

export type PoDetail = {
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

export type ApprovalUserData = {
  guid?: string
  job_title?: string
  name?: string
  status_approval?: string
}

export type PoSupplierListResponse = BaseResponse<Array<PoSupplier>>
export type CreatePurchaseOrderResponse = BaseResponse<any>
export type ListPurchaseOrderResponse = BaseResponse<Array<PurchaseOrder>>
export type DetailPurchaseOrderResponse = BaseResponse<PurchaseOrder>

const initialFilterPurchaseOrder: BaseRequest<FilterPurchaseOrder> = {
  filter: {
    set_po_number: false,
    po_number: '',
    set_outlet_id: false,
    outlet_id: '',
    set_supplier_id: false,
    supplier_id: '',
    set_pic_id: false,
    pic_id: '',
    set_due_date_receive: false,
    due_date_receive_from: null, // Format : yyyy-mm-ddThh:mm:ssZ
    due_date_receive_to: null, // Format : yyyy-mm-ddThh:mm:ssZ
    set_po_status: false,
    status: [], // LoV : {"draft","waiting for approval","approved","in process", "finished"}
    set_has_outstanding_quantity: false,
    has_outstanding_quantity: false,
    set_remarks: false,
    remarks: '',
    set_po_date: false,
    po_date_from: null, // Format : yyyy-mm-ddThh:mm:ssZ
    po_date_to: null, // Format : yyyy-mm-ddThh:mm:ssZ
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export {dummyData, initialFilterPurchaseOrder}
