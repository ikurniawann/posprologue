import {DATE_FORMAT, Response} from '@/_metronic/helpers'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

export type FilterRating = {
  set_book_order_guid?: boolean
  book_order_guid_value?: string
  set_outlet_guid?: boolean
  outlet_guid_value?: any[]
  set_start_date?: boolean
  start_date_value?: string
  set_end_date?: boolean
  end_date_value?: string
  set_rating?: boolean
  rating_value?: number
  set_employee_guid?: boolean
  employee_guid_value?: string
  set_employee_name?: boolean
  employee_name_value?: string
  set_area?: boolean
  area_value?: string
  set_region_id?: boolean
  region_id_value?: string
  set_city_id?: boolean
  city_id_value?: string
  set_brand_guid?: boolean
  brand_guid_value?: string
  set_sub_brand_guid?: boolean
  sub_brand_guid_value?: string
}

export type Rating = {
  guid?: string
  outlet?: Outlet
  rating?: number
  comment?: string
  created_at?: string
  book_order_number?: string
  pic_employee_guid?: string
  pic_employee_name?: string
  book_order?: BookOrder
}

export type Outlet = {
  area?: string
  guid?: string
  name?: string
  email?: string
  address?: null
  city_id?: string
  brand_id?: string
  city_name?: string
  region_id?: string
  brand_name?: string
  region_name?: string
  phone_number?: string
  sub_brand_id?: string
  sub_brand_name?: string
}

export type BookOrder = {
  guid?: string
  notes?: string
  duration?: number
  end_time?: string
  subtotal?: number
  start_time?: string
  type_order?: string
  room_number?: number
  booking_date?: string
  customer_name?: string
  is_assistance?: boolean
  type_facility?: string
  customer_phone?: string
  status_booking?: string
  customer_gender?: string
  book_order_number?: string
  transaction_number?: string
}

/**
 * Rating Detail
 */
export type RatingDetail = {
  guid?: string
  link_rating?: null
  rating?: number
  comment?: string
  created_at?: Date
  created_by?: string
  book_order?: Response<BookOrderDetail>
}

export type BookOrderDetail = {
  guid?: string
  book_order_number?: string
  outlet?: Outlet
  employee?: Employee
  customer?: Customer
  teraphist?: Teraphist
  type_order?: string
  room_number?: number
  type_facility?: string
  booking_date?: Date
  status_booking?: string
  duration?: number
  is_assistance?: boolean
  notes?: string
  detail?: Detail[]
  transaction?: Transaction
  rating?: RatingInfoDetail
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type Customer = {
  guid?: string
  name?: string
  phone?: string
  gender?: string
}

export type Detail = {
  book_detail_guid?: string
  product?: Product
}

export type Product = {
  product_guid?: string
  product_name?: string
  product_image?: ProductImage
  varian_guid?: string
  varian_name?: string
  varian_sku?: string
  sell_price?: number
  qty?: number
}

export type ProductImage = {
  thumbnail?: string
  images?: any[]
}

export type Employee = {
  guid?: string
  name?: string
}

export type RatingInfoDetail = {
  guid?: string
  rating?: number
  comment?: string
}

export type Teraphist = {
  guid?: string
  name?: string
  start_time?: Date
  end_time?: Date
}

export type Transaction = {
  transaction_id?: string
  transaction_number?: string
  summary?: {[key: string]: number}
  payment?: Payment
}

export type Payment = {
  payment_method_id?: string
  payment_method?: string
  payment_channel_id?: string
  payment_channel_name?: string
  payment_channel_logo?: string
}

export type ListRatingResponse = BaseResponse<Array<Rating>>
export type RatingDetailResponse = BaseResponse<RatingDetail>

const initialFilterRating: BaseRequest<FilterRating> = {
  filter: {
    set_book_order_guid: false,
    book_order_guid_value: '',
    set_outlet_guid: false,
    outlet_guid_value: [],
    set_start_date: true,
    start_date_value: moment().startOf('month').local().format(DATE_FORMAT.BASE),
    set_end_date: true,
    end_date_value: moment().endOf('month').local().format(DATE_FORMAT.BASE),
    set_rating: false,
    rating_value: 1,
    set_employee_guid: false,
    employee_guid_value: '',
    set_employee_name: false,
    employee_name_value: '',
    set_area: false,
    area_value: '',
    set_region_id: false,
    region_id_value: '',
    set_city_id: false,
    city_id_value: '',
    set_brand_guid: false,
    brand_guid_value: '',
    set_sub_brand_guid: false,
    sub_brand_guid_value: '',
  },
  limit: 100,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export {initialFilterRating}
