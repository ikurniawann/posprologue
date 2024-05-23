import { axios } from '@/_metronic/helpers/network/Axios'
import { BomRawMaterialDetailResponse, BomRawMaterialResponse, initialFilter } from './_models'
import { AxiosResponse } from 'axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const RAW_MATERIAL_SERVICE = '/raw-material-services'
const RAW_MATERIAL_BOM = `${RAW_MATERIAL_SERVICE}/raw-material-bom`
const RAW_MATERIAL_BOM_LIST = `${RAW_MATERIAL_BOM}/list`
const RAW_MATERIAL_BOM_DETAIL = `${RAW_MATERIAL_SERVICE}/raw-material-bom-detail`

export const getRawMaterialBomList = (
  body: typeof initialFilter
): Promise<BomRawMaterialResponse> => {
  return axios
    .post(RAW_MATERIAL_BOM_LIST, body)
    .then((d: AxiosResponse<BomRawMaterialResponse>) => d.data)
}

export const createBomRawMaterial = (body: any): Promise<BaseResponse<any>> => {
  return axios.post(RAW_MATERIAL_BOM, body).then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const getBomRawMaterial = (id: string): Promise<BomRawMaterialDetailResponse> => {
  return axios
    .get(`${RAW_MATERIAL_BOM}/${id}`)
    .then((d: AxiosResponse<BomRawMaterialDetailResponse>) => d.data)
}

export const updateBomRawMaterial = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${RAW_MATERIAL_BOM}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

// detail
export const createRawMaterialBomDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(RAW_MATERIAL_BOM_DETAIL, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const updateRawMaterialBomDetail = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${RAW_MATERIAL_BOM_DETAIL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const deleteRawMaterialBomDetail = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${RAW_MATERIAL_BOM_DETAIL}/${id}`, {
      data: body,
    })
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}
