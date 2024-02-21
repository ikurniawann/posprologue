import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

export type DashboardSalesBudgetMap = {
  outlet_guid?: string
  outlet_name?: string
  outlet_latitude?: string
  outlet_longitude?: string
  years?: number
  total_sales?: number
  total_quantity?: number
  sales_target?: number
  quantity_target?: number
  sales_rate?: Rate
  quantity_rate?: Rate
}

export type Rate = {
  origin?: number
  formated?: string
  color?: Color
}

export type Color = {
  name?: string
  hex?: string
}

export type DashboardSalesBudgetMapResponse = BaseResponse<Array<DashboardSalesBudgetMap>>
