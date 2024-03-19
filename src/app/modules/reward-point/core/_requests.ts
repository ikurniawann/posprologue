import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterRewardPoint, RewardPointQueryResponse, RewardPoint } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const CRM_API_URL = '/crm-services'
const GET_REWARD_POINT = '/rules/reward-point/list'
const GET_REWARD_POINT_BY_ID_URL = '/rules/reward-point'

const getRewardPoints = (
  body: BaseRequest<FilterRewardPoint>
): Promise<RewardPointQueryResponse> => {
  return axios
    .post(`${CRM_API_URL}${GET_REWARD_POINT}`, body)
    .then((d: AxiosResponse<RewardPointQueryResponse>) => d.data)
}

const getRewardPointById = (id: string | undefined): Promise<BaseResponse<RewardPoint>> => {
  return axios
    .get(`${CRM_API_URL}${GET_REWARD_POINT_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<RewardPoint>>) => d.data)
}

const createRewardPoint = (body: RewardPoint): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CRM_API_URL}${GET_REWARD_POINT_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateRewardPoint = (id: string, body: RewardPoint): Promise<BaseResponse<any>> => {
  return axios
    .put(`${CRM_API_URL}${GET_REWARD_POINT_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteRewardPoint = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${CRM_API_URL}${GET_REWARD_POINT_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getRewardPoints, createRewardPoint, getRewardPointById, updateRewardPoint, deleteRewardPoint}