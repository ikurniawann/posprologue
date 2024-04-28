import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type ProductionRawMaterialInHouse = {
  priority?: string
  production_number?: string
  date?: string
  supplier?: string
  pic?: string
  subtotal?: number
  actual_amount?: number
  outstanding_amount?: number
  delta_percentage?: number
  status?: string
}

export type FilterProductionRawMaterialInHouse = {
  set_code_category?: boolean
  code_category?: string
  set_name?: boolean
  name?: string
  set_description?: boolean
  description?: string
  set_order_number?: boolean
  order_number?: number
}

export const initialFilter: BaseRequest<FilterProductionRawMaterialInHouse> = {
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
