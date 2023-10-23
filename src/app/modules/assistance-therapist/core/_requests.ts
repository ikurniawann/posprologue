import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  AssistanceTherapist,
  AssistanceTherapistResponse,
  FilterAssistanceTherapist,
} from './_models'

const USER_MANAGEMENT_API_URL = '/hr-services'
const GET_ASSISTAMCE_THERAPIST_LIST = '/perbantuan/list'
const CREATE_ASSISTAMCE_THERAPIST = '/perbantuan'
const DETAIL_ASSISTAMCE_THERAPIST = '/perbantuan'
const UPDATE_ASSISTAMCE_THERAPIST = '/perbantuan'
const DELETE_ASSISTAMCE_THERAPIST = '/perbantuan'

const getAssistanceTherapist = (
  body: BaseRequest<FilterAssistanceTherapist>
): Promise<AssistanceTherapistResponse> => {
  return axios
    .post(`${USER_MANAGEMENT_API_URL}${GET_ASSISTAMCE_THERAPIST_LIST}`, body)
    .then((d: AxiosResponse<AssistanceTherapistResponse>) => d.data)
}

const getAssistanceTherapistById = (
  id: string | undefined
): Promise<BaseResponse<AssistanceTherapist>> => {
  return axios
    .get(`${USER_MANAGEMENT_API_URL}${DETAIL_ASSISTAMCE_THERAPIST}/${id}`)
    .then((d: AxiosResponse<BaseResponse<AssistanceTherapist>>) => d.data)
}

const deleteAssistanceTherapist = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${USER_MANAGEMENT_API_URL}${DELETE_ASSISTAMCE_THERAPIST}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const createAssistanceTherapist = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${USER_MANAGEMENT_API_URL}${CREATE_ASSISTAMCE_THERAPIST}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateAssistanceTherapist = (
  id: string | undefined,
  body: any
): Promise<BaseResponse<any>> => {
  return axios
    .put(`${USER_MANAGEMENT_API_URL}${UPDATE_ASSISTAMCE_THERAPIST}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createAssistanceTherapist,
  deleteAssistanceTherapist,
  getAssistanceTherapist, getAssistanceTherapistById, updateAssistanceTherapist
}

