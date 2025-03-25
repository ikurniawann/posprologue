import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

export type ReportByProduct = {
  summary?: SummaryReportByProduct
  list?: ListReportByProduct[] | []
}

export type ListReportByProduct = {
  summary?: ReportByProductSummary
  view_by?: ReportByProductViewBy
  sku_product_name?: string
  sku_variant_name?: string
  transaction_date?: string
  transaction_type?: string
  sku_product_category_name?: string
}

export type SummaryReportByProduct = {
  total_qty?: number
  total_gross_sales?: number
  total_discount?: number
  total_subtotal?: number
  total_total_cogs?: number
  total_gross_profit?: number
}

export type ReportByProductSummary = {
  total_qty: number
  total_cogs: number
  total_discount: number
  total_subtotal: number
  total_gross_sales: number
  total_gross_profit: number
}

export type ReportByProductViewBy = {
  city_id: string
  city_name: string
  outlet_area: string
  outlet_guid: string
  outlet_name: string
  region_id: string
  region_name: string
  brand_name: string
  brand_guid: string
  sub_brand_guid: string
  sub_brand_name: string
  area: string
}

export type FilterReportByProduct = {
  set_sub_brand_id?: boolean
  sub_brand_id?: any[]
  set_brand_id?: boolean
  brand_id?: any[]
  set_area?: boolean
  area?: any[]
  set_region_id?: boolean
  region_id?: any[]
  set_city_id?: boolean
  city_id?: any[]
  set_outlet_id?: boolean
  outlet_id?: any[]
  set_product_category_id?: boolean
  param_product_category_id?: any[]
  start_date?: string
  end_date?: string
  view_by?: string
}

export const initialFilterReportByProduct: FilterReportByProduct = {
  set_sub_brand_id: false,
  sub_brand_id: [],
  set_brand_id: false,
  brand_id: [],
  set_area: false,
  area: [],
  set_region_id: false,
  region_id: [],
  set_city_id: false,
  city_id: [],
  set_outlet_id: false,
  outlet_id: [],
  set_product_category_id: false,
  param_product_category_id: [],
  start_date: moment().local().startOf('month').format('yyyy-MM-DD'),
  end_date: moment().local().format('yyyy-MM-DD'),
  view_by: 'outlet', // outlet, brand, subbrand, area, region, city
}

export type ReportByProductQueryResponse = BaseResponse<ReportByProduct>

export interface IOutlet {
  id?: number
  outlet?: string
  area?: string
  region?: string
  city?: string
  date?: string
  type?: string
  product_variant?: string
  duration?: string
  category?: string
  collection?: string
  total_qty?: string
  gross_sales?: string
  total_discount?: string
  subtotal?: string
  cogs?: string
  gross_profit?: string
}

export const IOutletDummyState: IOutlet[] = [
  {
    id: 1,
    outlet: 'Mercure Jakarta Simatupang',
    area: 'WIB',
    region: 'Kota Adm. Jakarta Selatan',
    city: 'Jakarta Selatan',
    date: '1 November 2023',
    type: 'Point of Sales',
    product_variant: 'Deep Relaxing Massage',
    duration: '30 minutes',
    category: 'Promotion',
    collection: '',
    total_qty: '100.000.000',
    gross_sales: '150.000.000',
    total_discount: '1.000.000',
    subtotal: '200.000.000',
    cogs: '100.000.000',
    gross_profit: '300.000.000',
  },
  {
    id: 2,
    outlet: 'Mercure Jakarta Simatupang',
    area: 'WIB',
    region: 'Kota Adm. Jakarta Selatan',
    city: 'Jakarta Selatan',
    date: '1 November 2023',
    type: 'Point of Sales',
    product_variant: 'Tradition Heritage Massage',
    duration: '60 minutes',
    category: 'The Relaxing Massage',
    collection: '',
    total_qty: '100.000.000',
    gross_sales: '150.000.000',
    total_discount: '1.000.000',
    subtotal: '200.000.000',
    cogs: '100.000.000',
    gross_profit: '300.000.000',
  },
  {
    id: 3,
    outlet: 'Mercure Jakarta Simatupang',
    area: 'WIB',
    region: 'Kota Adm. Jakarta Selatan',
    city: 'Jakarta Selatan',
    date: '1 November 2023',
    type: 'Point of Sales',
    product_variant: 'Rejuvenate Massage',
    duration: '90 minutes',
    category: 'Promotion',
    collection: '',
    total_qty: '100.000.000',
    gross_sales: '150.000.000',
    total_discount: '1.000.000',
    subtotal: '200.000.000',
    cogs: '100.000.000',
    gross_profit: '300.000.000',
  },
  {
    id: 4,
    outlet: 'Mercure Jakarta Simatupang',
    area: 'WIB',
    region: 'Kota Adm. Jakarta Selatan',
    city: 'Jakarta Selatan',
    date: '1 November 2023',
    type: 'Point of Sales',
    product_variant: 'Aromatheraphy Massage',
    duration: '60 minutes',
    category: 'The Relaxing Massage',
    collection: '',
    total_qty: '100.000.000',
    gross_sales: '150.000.000',
    total_discount: '1.000.000',
    subtotal: '200.000.000',
    cogs: '100.000.000',
    gross_profit: '300.000.000',
  },
  {
    id: 5,
    outlet: 'Mercure Jakarta Simatupang',
    area: 'WIB',
    region: 'Kota Adm. Jakarta Selatan',
    city: 'Jakarta Selatan',
    date: '1 November 2023',
    type: 'Point of Sales',
    product_variant: 'Natural Healing',
    duration: '90 minutes',
    category: 'Promotion',
    collection: '',
    total_qty: '100.000.000',
    gross_sales: '150.000.000',
    total_discount: '1.000.000',
    subtotal: '200.000.000',
    cogs: '100.000.000',
    gross_profit: '300.000.000',
  },
  {
    id: 5,
    outlet: 'Mercure Jakarta Simatupang',
    area: 'WIB',
    region: 'Kota Adm. Jakarta Selatan',
    city: 'Jakarta Selatan',
    date: '1 November 2023',
    type: 'Point of Sales',
    product_variant: 'Body Glow',
    duration: '90 minutes',
    category: 'Promotion',
    collection: '',
    total_qty: '100.000.000',
    gross_sales: '150.000.000',
    total_discount: '1.000.000',
    subtotal: '200.000.000',
    cogs: '100.000.000',
    gross_profit: '300.000.000',
  },
  {
    id: 6,
    outlet: 'Mercure Jakarta Simatupang',
    area: 'WIB',
    region: 'Kota Adm. Jakarta Selatan',
    city: 'Jakarta Selatan',
    date: '1 November 2023',
    type: 'Point of Sales',
    product_variant: 'Body Sparkling',
    duration: '90 minutes',
    category: 'Promotion',
    collection: '',
    total_qty: '100.000.000',
    gross_sales: '150.000.000',
    total_discount: '1.000.000',
    subtotal: '200.000.000',
    cogs: '100.000.000',
    gross_profit: '300.000.000',
  },
  {
    id: 7,
    outlet: 'Mercure Jakarta Simatupang',
    area: 'WIB',
    region: 'Kota Adm. Jakarta Selatan',
    city: 'Jakarta Selatan',
    date: '1 November 2023',
    type: 'Point of Sales',
    product_variant: 'Couple Massage',
    duration: '60 minutes',
    category: 'Promotion',
    collection: '',
    total_qty: '100.000.000',
    gross_sales: '150.000.000',
    total_discount: '1.000.000',
    subtotal: '200.000.000',
    cogs: '100.000.000',
    gross_profit: '300.000.000',
  },
]
