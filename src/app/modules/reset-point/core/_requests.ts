import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterResetPoint, ResetPointQueryResponse, ResetPoint } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const CRM_API_URL = '/crm-services'
const GET_RESET_POINT = '/config-periode-point/list'
const GET_RESET_POINT_BY_ID_URL = '/config-periode-point'

const getResetPoints = (
  body: BaseRequest<FilterResetPoint>
): Promise<ResetPointQueryResponse> => {
  return axios
    .post(`${CRM_API_URL}${GET_RESET_POINT}`, body)
    .then((d: AxiosResponse<ResetPointQueryResponse>) => d.data)
}

const getResetPointById = (id: string | undefined): Promise<BaseResponse<ResetPoint>> => {
  return axios
    .get(`${CRM_API_URL}${GET_RESET_POINT_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<ResetPoint>>) => d.data)
}

const createResetPoint = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CRM_API_URL}${GET_RESET_POINT_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateResetPoint = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${CRM_API_URL}${GET_RESET_POINT_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteResetPoint = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${CRM_API_URL}${GET_RESET_POINT_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getResetPoints, createResetPoint, getResetPointById, updateResetPoint, deleteResetPoint}