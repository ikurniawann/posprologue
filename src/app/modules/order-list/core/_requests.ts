import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {BookingOrderQueryResponse} from './_models'

const ORDER_URL = '/booking-services'
const BOOKING_ORDER_LIST_URL = `${ORDER_URL}/booking/list`

export const getBookingOrders = (body: any): Promise<BookingOrderQueryResponse> => {
  return axios
    .post<BookingOrderQueryResponse>(BOOKING_ORDER_LIST_URL, body)
    .then((d: AxiosResponse<BookingOrderQueryResponse>) => d.data)
}
