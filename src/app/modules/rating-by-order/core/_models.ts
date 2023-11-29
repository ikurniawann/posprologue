import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type RatingByOrder = {
  order_id: string
  brand: RatingByOrderBrand
  sub_brand: RatingByOrderSubBrand
  area: string
  province: string
  outlet: RatingByOrderOutlet
  therapist: RatingByOrderEmployee
  customer: RatingByOrderCustomer
  total: number
  rating: number
}

export type RatingByOrderBrand = {
  name: string
}

export type RatingByOrderSubBrand = {
  name: string
}

export type RatingByOrderOutlet = {
  name: string
}

export type RatingByOrderEmployee = {
  name: string
}

export type RatingByOrderCustomer = {
  name: string
  phone: string
}

export const dummyDataRatingByOrder: Array<RatingByOrder> = [
  {
    order_id: 'ORD0001',
    brand: {
      name: 'Brand Name',
    },
    sub_brand: {
      name: 'Sub Brand Name',
    },
    area: 'WIB',
    province: 'Banten',
    outlet: {
      name: 'Outlet Tanggerang',
    },
    therapist: {
      name: 'Banu Rusman',
    },
    customer: {
      name: 'Arie Anggono',
      phone: '081234567890',
    },
    total: 500000,
    rating: 5,
  },
  {
    order_id: 'ORD0002',
    brand: {
      name: 'Brand Name',
    },
    sub_brand: {
      name: 'Sub Brand Name',
    },
    area: 'WIB',
    province: 'Jawa Barat',
    outlet: {
      name: 'Outlet Bandung',
    },
    therapist: {
      name: 'Yogie',
    },
    customer: {
      name: 'Arie Anggono',
      phone: '081234567890',
    },
    total: 350000,
    rating: 3,
  },
]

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
}

export type ListRatingResponse = BaseResponse<Array<Rating>>

const initialFilterRating: BaseRequest<FilterRating> = {
  filter: {
    set_book_order_guid: false,
    book_order_guid_value: '',
    set_outlet_guid: false,
    outlet_guid_value: [],
    set_start_date: false,
    start_date_value: '',
    set_end_date: false,
    end_date_value: '',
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
