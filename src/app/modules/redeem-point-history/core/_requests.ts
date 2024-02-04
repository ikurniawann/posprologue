import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRedeemPointHistory, RedeemPointHistoryQueryResponse, RedeemPointHistory } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const OUTET_API_URL = '/outlet-services'
const GET_CUSTOMER = '/customer/list'
const GET_CUSTOMER_BY_ID_URL = '/customer'

const getRedeemPointHistorys = (
  body: BaseRequest<FilterRedeemPointHistory>
): Promise<RedeemPointHistoryQueryResponse> => {
  return axios
    .post(`${OUTET_API_URL}${GET_CUSTOMER}`, body)
    .then((d: AxiosResponse<RedeemPointHistoryQueryResponse>) => d.data)
}

const getRedeemPointHistoryById = (id: string | undefined): Promise<BaseResponse<RedeemPointHistory>> => {
  return axios
    .get(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<RedeemPointHistory>>) => d.data)
}

const createRedeemPointHistory = (body: RedeemPointHistory): Promise<BaseResponse<any>> => {
  return axios
    .post(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateRedeemPointHistory = (id: string, body: RedeemPointHistory): Promise<BaseResponse<any>> => {
  return axios
    .put(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteRedeemPointHistory = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getRedeemPointHistorys, createRedeemPointHistory, getRedeemPointHistoryById, updateRedeemPointHistory, deleteRedeemPointHistory}