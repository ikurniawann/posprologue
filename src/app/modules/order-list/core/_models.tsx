import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

export type BookingOrder = {
  guid?: string
  notes?: string
  outlet?: Outlet
  customer?: Customer
  duration?: number
  employee?: Employee
  teraphist?: Teraphist
  created_at?: Date
  created_by?: string
  type_order?: string
  updated_at?: null
  updated_by?: null
  room_number?: number
  transaction?: Transaction
  booking_date?: Date
  is_assistance?: boolean
  type_facility?: string
  status_booking?: string
  book_order_number?: string
}

export type Customer = {
  guid?: string
  name?: string
  phone?: string
  gender?: string
}

export type Employee = {
  guid?: string
  name?: string
}

export type Outlet = {
  guid?: string
  name?: string
  address?: string
}

export type Teraphist = {
  guid?: string
  name?: string
  end_time?: string
  start_time?: string
}

export type Transaction = {
  subtotal?: number
  transaction_id?: null
  payment_method_guid?: null
}

export type FilterBookingOrder = {
  set_book_order_number?: boolean
  book_order_number?: string
  set_outlet_guid?: boolean
  outlet_guid?: string
  set_employee_guid?: boolean
  employee_guid?: string
  set_customer_name?: boolean
  customer_name?: string
  set_customer_phone?: boolean
  customer_phone?: string
  set_pic_employee_guid?: boolean
  pic_employee_guid?: string
  set_pic_employee_name?: boolean
  pic_employee_name?: string
  set_type_order?: boolean
  type_order?: string
  set_room_number?: boolean
  room_number?: number
  set_type_facility?: boolean
  type_facility?: string
  set_booking_date?: boolean
  booking_date?: string
  set_status_booking?: boolean
  status_booking?: string
  set_status_booking_multiple?: boolean
  status_booking_multipe?: Array<string>
}

export type BookingOrderQueryResponse = BaseResponse<Array<BookingOrder>>

export const initialFilter: BaseRequest<FilterBookingOrder> = {
  filter: {
    set_book_order_number: false,
    book_order_number: '',
    set_outlet_guid: false,
    outlet_guid: '',
    set_employee_guid: false,
    employee_guid: '',
    set_customer_name: false,
    customer_name: '',
    set_customer_phone: false,
    customer_phone: '',
    set_pic_employee_guid: false,
    pic_employee_guid: '',
    set_pic_employee_name: false,
    pic_employee_name: '',
    set_type_order: false,
    type_order: '',
    set_room_number: false,
    room_number: 0,
    set_type_facility: false,
    type_facility: '',
    set_booking_date: false,
    booking_date: '',
    set_status_booking: false,
    status_booking: '',
    set_status_booking_multiple: false,
    status_booking_multipe: [],
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
