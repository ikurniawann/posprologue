import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterApprovalConfiguration, ApprovalConfigurationQueryResponse, ApprovalConfiguration } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const HR_API_URL = '/hr-services'
const GET_APPROVAL_CONFIGURATION = '/approval/workflow/list'
const GET_APPROVAL_CONFIGURATION_BY_ID_URL = '/approval/workflow'
const GET_APPROVAL_CONFIGURATION_USER_BY_ID_URL = '/approval/workflow/user'

const getApprovalConfigurations = (
  body: BaseRequest<FilterApprovalConfiguration>
): Promise<ApprovalConfigurationQueryResponse> => {
  return axios
    .post(`${HR_API_URL}${GET_APPROVAL_CONFIGURATION}`, body)
    .then((d: AxiosResponse<ApprovalConfigurationQueryResponse>) => d.data)
}

const getApprovalConfigurationById = (id: string | undefined): Promise<BaseResponse<ApprovalConfiguration>> => {
  return axios
    .get(`${HR_API_URL}${GET_APPROVAL_CONFIGURATION_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<ApprovalConfiguration>>) => d.data)
}

const createApprovalConfiguration = (body: ApprovalConfiguration): Promise<BaseResponse<any>> => {
  return axios
    .post(`${HR_API_URL}${GET_APPROVAL_CONFIGURATION_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const createApprovalConfigurationUser = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${HR_API_URL}${GET_APPROVAL_CONFIGURATION_USER_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateApprovalConfiguration = (id: string, body: ApprovalConfiguration): Promise<BaseResponse<any>> => {
  return axios
    .put(`${HR_API_URL}${GET_APPROVAL_CONFIGURATION_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteApprovalConfiguration = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${HR_API_URL}${GET_APPROVAL_CONFIGURATION_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteApprovalConfigurationUser = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${HR_API_URL}${GET_APPROVAL_CONFIGURATION_USER_BY_ID_URL}`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getApprovalConfigurations, createApprovalConfiguration, getApprovalConfigurationById, updateApprovalConfiguration, deleteApprovalConfiguration, createApprovalConfigurationUser, deleteApprovalConfigurationUser}