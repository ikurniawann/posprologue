import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {DetailBookingResponse, OutletWithStatusResponse, UpdateBookingResponse} from './_models'

const BOOKING_URL = '/booking-services'
const BOOKING_ID_URL = `${BOOKING_URL}/booking`

export const getBookingDetail = (id: string): Promise<DetailBookingResponse> => {
  return axios
    .get<DetailBookingResponse>(`${BOOKING_ID_URL}/${id}`)
    .then((d: AxiosResponse<DetailBookingResponse>) => d.data)
}

export const updateBooking = (id: string, body: any): Promise<UpdateBookingResponse> => {
  return axios
    .put<UpdateBookingResponse>(`${BOOKING_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<UpdateBookingResponse>) => d.data)
}

export const assignTherapist = (id: string, body: any): Promise<UpdateBookingResponse> => {
  return axios
    .put<UpdateBookingResponse>(`${BOOKING_ID_URL}/${id}/assigned`, body)
    .then((d: AxiosResponse<UpdateBookingResponse>) => d.data)
}

export const addTreatment = (id: string, body: any): Promise<UpdateBookingResponse> => {
  return axios
    .post<UpdateBookingResponse>(`${BOOKING_ID_URL}/${id}/product`, body)
    .then((d: AxiosResponse<UpdateBookingResponse>) => d.data)
}

export const deleteTreatment = (id: string, body: any): Promise<UpdateBookingResponse> => {
  return axios
    .delete<UpdateBookingResponse>(`${BOOKING_ID_URL}/${id}/product`, {data: body})
    .then((d: AxiosResponse<UpdateBookingResponse>) => d.data)
}

export const getOutletWithStatus = (body: any): Promise<OutletWithStatusResponse> => {
  return axios
    .post<OutletWithStatusResponse>(`${BOOKING_ID_URL}/list/outlet-status`, body)
    .then((d) => d.data)
}

export const cancelBooking = (id: string): Promise<UpdateBookingResponse> => {
  return axios
    .put<UpdateBookingResponse>(`${BOOKING_ID_URL}/${id}/cancel`)
    .then((d: AxiosResponse<UpdateBookingResponse>) => d.data)
}
