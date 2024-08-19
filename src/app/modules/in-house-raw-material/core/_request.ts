import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  FilterInHouseRawMaterial,
  InHouseRawMaterialDetailResponse,
  InHouseRawMaterialProductSummaryResponse,
  InHouseRawMaterialResponse,
} from './_models'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const RAW_MATERIAL_SERVICE = '/raw-material-services'
const PRODUCTION_IN_HOUSE_RM_LIST = '/production/raw-material/in-house/list'
const PRODUCTION_IN_HOUSE_RM_CREATE = '/production/raw-material/in-house'
const PRODUCTION_IN_HOUSE_RM_DETAIL = '/production/raw-material/in-house/detail'
const PRODUCTION_IN_HOUSE_RM_DETAIL_UPDATE = `${PRODUCTION_IN_HOUSE_RM_DETAIL}/update`
const PRODUCTION_IN_HOUSE_RM_DETAIL_DELETE = `${PRODUCTION_IN_HOUSE_RM_DETAIL}/delete`
const PRODUCTION_IN_HOUSE_SUMMARY_PROCESS = `${PRODUCTION_IN_HOUSE_RM_CREATE}/summary-in-process`
const PRODUCTION_IN_HOUSE_SUMMARY_PARTIAL = `${PRODUCTION_IN_HOUSE_RM_CREATE}/summary-partial`
const PRODUCTION_IN_HOUSE_SUMMARY_FINISHED = `${PRODUCTION_IN_HOUSE_RM_CREATE}/summary-finished`
const RAW_MATERIAL_BOM_BY_RAW_MATERIAL_ID = `${RAW_MATERIAL_SERVICE}/raw-material-bom/by-raw-material`
const IN_HOUSE_RAW_MATERIAL = `${RAW_MATERIAL_SERVICE}/po-in-house/raw-material`
const IN_HOUSE_RAW_MATERIAL_LIST = `${RAW_MATERIAL_SERVICE}/po-in-house/raw-material/list`

// summary
export const summaryProcess = (body: any): Promise<InHouseRawMaterialProductSummaryResponse> => {
  return axios
    .post(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_SUMMARY_PROCESS}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const summaryPartial = (body: any): Promise<InHouseRawMaterialProductSummaryResponse> => {
  return axios
    .post(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_SUMMARY_PARTIAL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const summaryFinished = (body: any): Promise<InHouseRawMaterialProductSummaryResponse> => {
  return axios
    .post(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_SUMMARY_FINISHED}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const getRawMaterialBomByRawMaterialId = (id: string, outletId: string): Promise<any> => {
  return axios
    .get(`${RAW_MATERIAL_BOM_BY_RAW_MATERIAL_ID}?raw_material_id=${id}&outlet_id=${outletId}`)
    .then((d) => d.data)
}

// in house
export const createInHouse = (body: any) => {
  return axios.post(IN_HOUSE_RAW_MATERIAL, body).then((d) => d.data)
}

export const getInHouseList = (body: any) => {
  return axios.post(IN_HOUSE_RAW_MATERIAL_LIST, body).then((d) => d.data)
}

export const getInHouse = (id: any) => {
  return axios.get(`${IN_HOUSE_RAW_MATERIAL}/${id}`).then((d) => d.data)
}

export const updateInHouse = (id: string, body: any) => {
  return axios.put(`${IN_HOUSE_RAW_MATERIAL}/${id}`, body).then((d) => d.data)
}

export const deleteInHouse = (id: string) => {
  return axios.delete(`${IN_HOUSE_RAW_MATERIAL}/${id}`).then((d) => d.data)
}

// detail
export const createDetailInHouse = (body: any) => {
  return axios.post(`${IN_HOUSE_RAW_MATERIAL}/detail`, body).then((d) => d.data)
}

export const updateDetailInHouse = (body: any) => {
  return axios.put(`${IN_HOUSE_RAW_MATERIAL}/detail/update`, body).then((d) => d.data)
}

export const deleteDetailInHouse = (body: any) => {
  return axios.delete(`${IN_HOUSE_RAW_MATERIAL}/detail/delete`, body).then((d) => d.data)
}

// bom
export const createBom = (body: any) => {
  return axios.post(`${IN_HOUSE_RAW_MATERIAL}/bom`, body).then((d) => d.data)
}

export const updateBom = (body: any) => {
  return axios.put(`${IN_HOUSE_RAW_MATERIAL}/bom/update`, body).then((d) => d.data)
}

export const deleteBom = (body: any) => {
  return axios.delete(`${IN_HOUSE_RAW_MATERIAL}/bom/delete`, {data: body}).then((d) => d.data)
}

// overhead
export const createOverhead = (body: any) => {
  return axios.post(`${IN_HOUSE_RAW_MATERIAL}/overhead`, body).then((d) => d.data)
}

export const updateOverhead = (body: any) => {
  return axios.put(`${IN_HOUSE_RAW_MATERIAL}/overhead/update`, body).then((d) => d.data)
}

export const deleteOverhead = (body: any) => {
  return axios.delete(`${IN_HOUSE_RAW_MATERIAL}/overhead/delete`, {data: body}).then((d) => d.data)
}
