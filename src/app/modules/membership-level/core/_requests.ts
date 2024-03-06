import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterMembershipLevel, MembershipLevelQueryResponse, MembershipLevel } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const CRM_API_URL = '/crm-services'
const GET_MEMBERSHIP_LEVEL = '/level-membership/list'
const GET_MEMBERSHIP_LEVEL_BY_ID_URL = '/level-membership'

const getMembershipLevels = (
  body: BaseRequest<FilterMembershipLevel>
): Promise<MembershipLevelQueryResponse> => {
  return axios
    .post(`${CRM_API_URL}${GET_MEMBERSHIP_LEVEL}`, body)
    .then((d: AxiosResponse<MembershipLevelQueryResponse>) => d.data)
}

const getMembershipLevelById = (id: string | undefined): Promise<BaseResponse<MembershipLevel>> => {
  return axios
    .get(`${CRM_API_URL}${GET_MEMBERSHIP_LEVEL_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<MembershipLevel>>) => d.data)
}

const createMembershipLevel = (body: MembershipLevel): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CRM_API_URL}${GET_MEMBERSHIP_LEVEL_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateMembershipLevel = (id: string, body: MembershipLevel): Promise<BaseResponse<any>> => {
  return axios
    .put(`${CRM_API_URL}${GET_MEMBERSHIP_LEVEL_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteMembershipLevel = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${CRM_API_URL}${GET_MEMBERSHIP_LEVEL_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getMembershipLevels, createMembershipLevel, getMembershipLevelById, updateMembershipLevel, deleteMembershipLevel}