import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterMembershipType, MembershipTypeQueryResponse, MembershipType } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const CRM_API_URL = '/crm-services'
const GET_MEMBERSHIP_TYPE = '/membership-type/list'
const GET_MEMBERSHIP_TYPE_BY_ID_URL = '/membership-type'

const getMembershipTypes = (
  body: BaseRequest<FilterMembershipType>
): Promise<MembershipTypeQueryResponse> => {
  return axios
    .post(`${CRM_API_URL}${GET_MEMBERSHIP_TYPE}`, body)
    .then((d: AxiosResponse<MembershipTypeQueryResponse>) => d.data)
}

const getMembershipTypeById = (id: string | undefined): Promise<BaseResponse<MembershipType>> => {
  return axios
    .get(`${CRM_API_URL}${GET_MEMBERSHIP_TYPE_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<MembershipType>>) => d.data)
}

const createMembershipType = (body: MembershipType): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CRM_API_URL}${GET_MEMBERSHIP_TYPE_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateMembershipType = (id: string, body: MembershipType): Promise<BaseResponse<any>> => {
  return axios
    .put(`${CRM_API_URL}${GET_MEMBERSHIP_TYPE_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteMembershipType = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${CRM_API_URL}${GET_MEMBERSHIP_TYPE_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getMembershipTypes, createMembershipType, getMembershipTypeById, updateMembershipType, deleteMembershipType}