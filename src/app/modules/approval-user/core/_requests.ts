import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { ApprovalLogUserQueryResponse, ApprovalLogUserRequest, FilterApprovalLogUser } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const HR_API_URL = '/hr-services'
const CREATE_APPROVAL_LOG_USER = '/approval/user'
const GET_APPROVAL_LOG_USER_LIST = '/approval/user/list'
const APPROVE_LOG_USER = '/approval/user/approve'
const REJECT_LOG_USER = '/approval/user/reject'

const getApprovalLogUserList = (body: BaseRequest<FilterApprovalLogUser>): Promise<ApprovalLogUserQueryResponse> => {
  return axios
    .post(`${HR_API_URL}${GET_APPROVAL_LOG_USER_LIST}`, body)
    .then((d: AxiosResponse<ApprovalLogUserQueryResponse>) => d.data)
}

const createApprovalLogUser = (body: ApprovalLogUserRequest): Promise<BaseResponse<any>> => {
  return axios
    .post(`${HR_API_URL}${CREATE_APPROVAL_LOG_USER}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const approveApprovalLogUser = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .put(`${HR_API_URL}${APPROVE_LOG_USER}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const rejectApprovalLogUser = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .put(`${HR_API_URL}${REJECT_LOG_USER}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {createApprovalLogUser, getApprovalLogUserList, approveApprovalLogUser, rejectApprovalLogUser}