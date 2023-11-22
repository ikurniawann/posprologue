import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

const dummyData = [
  {
    receive_number: 'R0001',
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
  receive_number: string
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

// Receive Purchase Order
export type ReceivePurchaseOrder = {
  guid?: string
  receive_number?: string
  po_number?: string
  purchase_order_id?: string
  outlet_id?: string
  outlet_name?: string
  supplier_id?: string
  supplier_name?: string
  pic_id?: string
  pic_name?: string
  total_quantity?: number
  subtotal?: number
  total_tax?: number
  grand_total?: number
  remarks?: null
  invoice_number?: null
  details?: Detail[]
  created_at?: Date
  created_by?: string
}

export type Detail = {
  guid?: string
  po_receive_id?: string
  raw_material_id?: string
  raw_material_name?: string
  unit_large_id?: string
  unit_large_name?: string
  unit_type?: string
  conversion?: number
  arrival_quantity?: number
  receive_quantity?: number
  price?: number
  tax?: number
  total_tax?: number
  subtotal?: number
  grand_total?: number
  return_quantity?: number
  outstanding_receive?: number
  created_at?: Date
  created_by?: string
}

export type FilterReceivePo = {
  set_receive_number?: boolean
  receive_number?: string
  set_purchase_order_id?: boolean
  purchase_order_id?: string
  set_outlet_id?: boolean
  outlet_id?: string
  set_supplier_id?: boolean
  supplier_id?: string
  set_pic_id?: boolean
  pic_id?: string
  set_receive_date?: boolean
  start_receive_date?: string
  end_receive_date?: string
  set_invoice_number?: boolean
  invoice_number?: string
  set_remarks?: boolean
  remarks?: string
}

export type ListReceivePurchaseOrderResponse = BaseResponse<Array<ReceivePurchaseOrder>>
export type ReceivePurchaseOrderDetailResponse = BaseResponse<ReceivePurchaseOrder>
export type ReceivePurchaseOrderResponse = BaseResponse<any>

const initialFilterReceivePurchaseOrder: BaseRequest<FilterReceivePo> = {
  filter: {
    set_receive_number: false,
    receive_number: '',
    set_purchase_order_id: false,
    purchase_order_id: '',
    set_outlet_id: false,
    outlet_id: '',
    set_supplier_id: false,
    supplier_id: '',
    set_pic_id: false,
    pic_id: '',
    set_receive_date: false,
    start_receive_date: undefined,
    // Format : yyyy-mm-ddT00:00:00Z
    end_receive_date: undefined,
    set_invoice_number: false,
    invoice_number: '',
    set_remarks: false,
    remarks: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export {dummyData, initialFilterReceivePurchaseOrder}
