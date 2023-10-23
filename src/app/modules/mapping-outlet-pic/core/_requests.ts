import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterMappingOutletPic, MappingOutletPicQueryResponse, MappingOutletPic } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const HR_API_URL = '/hr-services'
const GET_MAPPING_OUTLET_PIC = '/mapping-outlet-pic/list'
const GET_MAPPING_OUTLET_PIC_BY_ID_URL = '/outlet/mapping-outlet-pic'

const getMappingOutletPic = (
  body: BaseRequest<FilterMappingOutletPic>
): Promise<MappingOutletPicQueryResponse> => {
  return axios
    .post(`${HR_API_URL}${GET_MAPPING_OUTLET_PIC}`, body)
    .then((d: AxiosResponse<MappingOutletPicQueryResponse>) => d.data)
}

const getMappingOutletPicById = (id: string | undefined): Promise<BaseResponse<MappingOutletPic>> => {
  return axios
    .get(`${HR_API_URL}${GET_MAPPING_OUTLET_PIC_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<MappingOutletPic>>) => d.data)
}

const createMappingOutletPic = (body: MappingOutletPic): Promise<BaseResponse<any>> => {
  return axios
    .post(`${HR_API_URL}${GET_MAPPING_OUTLET_PIC_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateMappingOutletPic = (id: string, body: MappingOutletPic): Promise<BaseResponse<any>> => {
  return axios
    .put(`${HR_API_URL}${GET_MAPPING_OUTLET_PIC_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteMappingOutletPic = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${HR_API_URL}${GET_MAPPING_OUTLET_PIC_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getMappingOutletPic, createMappingOutletPic, getMappingOutletPicById, updateMappingOutletPic, deleteMappingOutletPic}