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

export const getProductionInHouseRawMaterialList = (
  body: BaseRequest<FilterInHouseRawMaterial>
): Promise<InHouseRawMaterialResponse> => {
  return axios
    .post(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_LIST}`, body)
    .then((d: AxiosResponse<InHouseRawMaterialResponse>) => d.data)
}

export const createProductionInHouseRawMaterial = (body: any): Promise<any> => {
  return axios
    .post(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_CREATE}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const getProductionInHouseRawMaterialDetail = (
  id: string
): Promise<InHouseRawMaterialDetailResponse> => {
  return axios
    .get(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_CREATE}/${id}`)
    .then((d: AxiosResponse<InHouseRawMaterialDetailResponse>) => d.data)
}

export const updateProductionInHouseRawMaterial = (id: string, body: any): Promise<any> => {
  return axios
    .put(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_CREATE}/${id}/production`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const deleteProductionInHouseRawMaterial = (id: string): Promise<any> => {
  return axios
    .delete(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_CREATE}/${id}/production`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

// details
export const getProductionInHouseRawMaterialProductDetail = (body: any): Promise<any> => {
  return axios
    .post(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_DETAIL}/list`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const createProductionInHouseRawMaterialDetail = (body: any): Promise<any> => {
  return axios
    .post(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_DETAIL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const updateProductionInHouseRawMaterialDetail = (body: any): Promise<any> => {
  return axios
    .put(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_DETAIL_UPDATE}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const deleteProductionInHouseRawMaterialDetail = (body: any): Promise<any> => {
  return axios
    .post(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_DETAIL_DELETE}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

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
