import { axios } from '@/_metronic/helpers/network/Axios'
import { BomProductDetailResponse, BomProductResponse, initialFilter } from './_models'
import { AxiosResponse } from 'axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const RAW_MATERIAL_SERVICE = '/raw-material-services'
const PRODUCT_BOM = `${RAW_MATERIAL_SERVICE}/product-bom`
const PRODUCT_BOM_LIST = `${PRODUCT_BOM}/list`
const PRODUCT_BOM_DETAIL = `${RAW_MATERIAL_SERVICE}/product-bom-detail`

export const getBomProductList = (body: typeof initialFilter): Promise<BomProductResponse> => {
  return axios
    .post(`${PRODUCT_BOM_LIST}`, body)
    .then((d: AxiosResponse<BomProductResponse>) => d.data)
}

export const createBomProduct = (body: any): Promise<BaseResponse<any>> => {
  return axios.post(PRODUCT_BOM, body).then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const getBomProduct = (id: string): Promise<BomProductDetailResponse> => {
  return axios
    .get(`${PRODUCT_BOM}/${id}`)
    .then((d: AxiosResponse<BomProductDetailResponse>) => d.data)
}

export const updateBomProduct = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_BOM}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

// details
export const createBomProductDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios.post(PRODUCT_BOM_DETAIL, body).then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const updateBomProductDetail = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_BOM_DETAIL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const deleteBomProductDetail = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_BOM_DETAIL}/${id}`, {
      data: body,
    })
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}
