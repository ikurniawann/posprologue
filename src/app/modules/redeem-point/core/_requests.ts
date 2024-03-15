import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRedeemPoint, RedeemPointQueryResponse, RedeemPoint } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const CRM_API_URL = '/crm-services'
const GET_REDEEM_POINT = '/rules/redeem-point/list'
const GET_REDEEM_POINT_BY_ID_URL = '/rules/redeem-point'

const getRedeemPoints = (
  body: BaseRequest<FilterRedeemPoint>
): Promise<RedeemPointQueryResponse> => {
  return axios
    .post(`${CRM_API_URL}${GET_REDEEM_POINT}`, body)
    .then((d: AxiosResponse<RedeemPointQueryResponse>) => d.data)
}

const getRedeemPointById = (id: string | undefined): Promise<BaseResponse<RedeemPoint>> => {
  return axios
    .get(`${CRM_API_URL}${GET_REDEEM_POINT_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<RedeemPoint>>) => d.data)
}

const createRedeemPoint = (body: RedeemPoint): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CRM_API_URL}${GET_REDEEM_POINT_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateRedeemPoint = (id: string, body: RedeemPoint): Promise<BaseResponse<any>> => {
  return axios
    .put(`${CRM_API_URL}${GET_REDEEM_POINT_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteRedeemPoint = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${CRM_API_URL}${GET_REDEEM_POINT_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getRedeemPoints, createRedeemPoint, getRedeemPointById, updateRedeemPoint, deleteRedeemPoint}