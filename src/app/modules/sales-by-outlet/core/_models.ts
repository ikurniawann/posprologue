import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment'

export type FilterSalesByOutlet = {
  set_brand_id?: boolean
  brand_id?: any[]
  set_sub_brand_id?: boolean
  sub_brand_id?: any[]
  set_region_id?: boolean
  region_id?: any[]
  set_city_id?: boolean
  city_id?: any[]
  set_area?: boolean
  area?: string[]
  set_date?: boolean
  date_from?: string
  date_to?: string
  is_all_data?: boolean
}

export const initialFilterSalesByOutlet: FilterSalesByOutlet = {
  set_brand_id: false,
  brand_id: [],
  set_sub_brand_id: false,
  sub_brand_id: [],
  set_region_id: false,
  region_id: [],
  set_city_id: false,
  city_id: [],
  set_area: false,
  area: [],
  set_date: true,
  date_from: moment().startOf('M').format(moment.HTML5_FMT.DATE),
  date_to: moment().format(moment.HTML5_FMT.DATE),
  is_all_data: false,
}

export type SalesByOutletResponseData = {
  outlet?: SalesByOutletData[]
  summary?: SalesByOutletData
}

export type SalesByOutletData = {
  outlet_name?: string
  area?: string
  region?: string
  city?: string
  total_quantity?: number
  target_treatment?: number
  gross_revenue?: number
  cogs?: number
  gross_profit?: number
  total_product_discount?: number
  subtotal?: number
  tax?: number
  service_charge?: number
  discount_transaction?: number
  revenue_exclude_tax_services?: number
  rounding?: number
  grandtotal?: number
  target_revenue?: number
  revenue_share_to_outlet?: number
  revenue_share_to_hotel?: number
  service_share_to_outlet?: number
  service_share_to_hotel?: number
}

export type SalesByOutletResponse = BaseResponse<SalesByOutletResponseData>
