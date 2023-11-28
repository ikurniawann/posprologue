import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment'
import {Treatment} from '../../order/core/_Mocks'

export interface Appoinment {
  id: number
  status: string
  treatments: string[]
  room: string
}

export interface EventItem {
  start?: Date | string
  end?: Date | string
  data?: {appoinment?: Appoinment}
  isDraggable?: boolean
  isResizable?: boolean
  resourceId?: string
  orderId?: string
  color?: string
}

export type Therapist = {
  id: number
  name: string
  isAvailable: boolean
}

export type Order = {
  id: number
  booking_date: string
  treatment: Treatment[]
  therapist: string
  room_type: string
  note: string
  status?: string
  color?: string
}

/**
 * Booking Order Detail Model
 */
export type BookingOrderDetail = {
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
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
  rating?: Rating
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
  varian_guid?: string
  varian_name?: string
  varian_sku?: string
  sell_price?: number
  qty?: number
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
  guid?: null
  name?: null
  start_time?: null
  end_time?: null
}

export type Transaction = {
  transaction_id?: null
  subtotal?: number
  payment_method_guid?: null
}

export type Rating = {
  guid?: string
  rating?: number
  comment?: string
}

export type OutletWithStatus = {
  assigned?: number
  canceled?: number
  complete?: number
  unassign?: number
  confirmed?: number
  outlet_name?: string
  in_treatment?: number
  need_confirm?: number
  outlet_guid?: string
  order_expired?: number
  outlet_address?: string
  awaiting_payment?: number
}

export type DetailBookingResponse = BaseResponse<BookingOrderDetail>
export type UpdateBookingResponse = BaseResponse<any>
export type OutletWithStatusResponse = BaseResponse<Array<OutletWithStatus>>

export const AVAILABLE_THERAPIST: Therapist[] = [
  {
    id: 1,
    name: 'Arie Anggono',
    isAvailable: true,
  },
  {id: 2, name: 'Banu Rusman', isAvailable: false},
  {id: 3, name: 'Ilham Kurniawan', isAvailable: false},
  {id: 4, name: 'Vinza', isAvailable: true},
  {id: 5, name: 'Yogie Nugroho', isAvailable: true},
]

const momentToday = moment().format('yyyy-MM-DD')
export const ORDER: Order[] = [
  {
    id: 1,
    booking_date: `${momentToday} 14:00:00`,
    treatment: [{id: 3, name: 'Body Scrub', price: 350000, duration: 120}],
    therapist: 'Arie Anggono',
    room_type: 'cabin',
    note: '',
    status: 'unassign',
    color: '#dbdfe9',
  },
  {
    id: 2,
    booking_date: `${momentToday} 20:00:00`,
    treatment: [{id: 3, name: 'Body Scrub', price: 350000, duration: 120}],
    therapist: 'Banu Rusman',
    room_type: 'non-cabin',
    note: '',
    status: 'assigned',
    color: '#50cd89',
  },
  {
    id: 3,
    booking_date: `${momentToday} 12:00:00`,
    treatment: [{id: 3, name: 'Body Scrub', price: 350000, duration: 120}],
    therapist: 'Vinza',
    room_type: 'cabin',
    note: '',
    status: 'need-confirm',
    color: '#ffc700',
  },
]
