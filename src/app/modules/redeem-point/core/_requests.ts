import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRedeemPoint, RedeemPointQueryResponse, RedeemPoint } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const OUTET_API_URL = '/outlet-services'
const GET_CUSTOMER = '/customer/list'
const GET_CUSTOMER_BY_ID_URL = '/customer'

const getRedeemPoints = (
  body: BaseRequest<FilterRedeemPoint>
): Promise<RedeemPointQueryResponse> => {
  return axios
    .post(`${OUTET_API_URL}${GET_CUSTOMER}`, body)
    .then((d: AxiosResponse<RedeemPointQueryResponse>) => d.data)
}

const getRedeemPointById = (id: string | undefined): Promise<BaseResponse<RedeemPoint>> => {
  return axios
    .get(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<RedeemPoint>>) => d.data)
}

const createRedeemPoint = (body: RedeemPoint): Promise<BaseResponse<any>> => {
  return axios
    .post(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateRedeemPoint = (id: string, body: RedeemPoint): Promise<BaseResponse<any>> => {
  return axios
    .put(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteRedeemPoint = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getRedeemPoints, createRedeemPoint, getRedeemPointById, updateRedeemPoint, deleteRedeemPoint}