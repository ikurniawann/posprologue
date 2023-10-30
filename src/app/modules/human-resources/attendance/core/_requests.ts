import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {
  AssistanceTherapistResponse,
  FilterAssistanceTherapist,
  FilterMappingOutletPic,
  MappingOutletPicResponse,
} from './_models'

const USER_MANAGEMENT_API_URL = '/hr-services'
const GET_ASSISTAMCE_THERAPIST_LIST = '/perbantuan/list'
const CREATE_ASSISTAMCE_THERAPIST = '/perbantuan'
const UPDATE_ASSISTAMCE_THERAPIST = '/perbantuan'
const GET_MAPPING_OUTLET_PIC = '/mapping-outlet-pic/list'

const getAssistanceTherapist = (
  body: BaseRequest<FilterAssistanceTherapist>
): Promise<AssistanceTherapistResponse> => {
  return axios
    .post(`${USER_MANAGEMENT_API_URL}${GET_ASSISTAMCE_THERAPIST_LIST}`, body)
    .then((d: AxiosResponse<AssistanceTherapistResponse>) => d.data)
}

const getMappingOutletPic = (
  body: BaseRequest<FilterMappingOutletPic>
): Promise<MappingOutletPicResponse> => {
  return axios
    .post(`${USER_MANAGEMENT_API_URL}${GET_MAPPING_OUTLET_PIC}`, body)
    .then((d: AxiosResponse<MappingOutletPicResponse>) => d.data)
}

const deleteAssistanceTherapist = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${USER_MANAGEMENT_API_URL}${GET_MAPPING_OUTLET_PIC}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const createAssistanceTherapist = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${USER_MANAGEMENT_API_URL}${CREATE_ASSISTAMCE_THERAPIST}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateAssistanceTherapist = (id: string | undefined): Promise<BaseResponse<any>> => {
  let body: any = null
  console.log(id)
  if (id) {
    body = {
      logPerbantuanList: [{guid_log: id}],
    }
    console.log(body)
  }

  return axios
    .put(`${USER_MANAGEMENT_API_URL}${UPDATE_ASSISTAMCE_THERAPIST}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createAssistanceTherapist,
  deleteAssistanceTherapist,
  getAssistanceTherapist,
  getMappingOutletPic,
  updateAssistanceTherapist,
}
