import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type ProductionRawMaterialInHouseProcess = {
  process_name?: string
  production_number_process?: string
  production_number?: string
  process_date?: string
  due_date?: string
  supplier?: string
  target_quantity?: number
  target_amount?: number
  actual_quantity?: number
  actual_amount?: number
  outstanding_quantity?: number
  outstanding_amount?: number
  pic?: string
  status?: string
}

export type BillOfMaterial = {
  name?: string
  qty?: number
  unit?: string
  price?: number
  subtotal?: number
}

type Overhead = {
  name?: string
  quantity?: number
  unit?: string
  price?: number
  total?: number
}

export type Process = {
  name?: string
  supplier?: string
  pic?: string
  start_date?: string
  end_date?: string
  bill_of_material?: BillOfMaterial[]
  overhead?: Overhead[]
  additional_cost?: number
}

type RawMaterial = {
  raw_material: {
    name?: string
    price?: number
    unit?: string
  }
  qty?: number
  target?: number
  amount?: number
  outstanding_qty?: number
  outstanding_amount?: number
  status?: string
}

export type ProductionRawMaterialInHouseProcessForm = {
  outlet?: string
  production_number?: string
  date?: string
  due_date?: string
  delivery_date?: string
  status?: string
  bill_of_material?: BillOfMaterial[]
  raw_material?: RawMaterial[]
  process?: Process[]
}

export type FilterProductionRawMaterialInHouseProcess = {
  set_code_category?: boolean
  code_category?: string
  set_name?: boolean
  name?: string
  set_description?: boolean
  description?: string
  set_order_number?: boolean
  order_number?: number
}

export const initialFilter: BaseRequest<FilterProductionRawMaterialInHouseProcess> = {
  filter: {
    set_code_category: false,
    code_category: '',
    set_name: false,
    name: '',
    set_description: false,
    description: '',
    set_order_number: false,
    order_number: 0,
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
