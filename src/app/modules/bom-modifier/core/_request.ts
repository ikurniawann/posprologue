import {axios} from '@/_metronic/helpers/network/Axios'
import {ModifierBomDetailResponse, ModifierBomResponse, initialFilter} from './_models'
import {AxiosResponse} from 'axios'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const PRODUCT_SERVICE = '/product-services'
const PRODUCT_BOM = `${PRODUCT_SERVICE}/modifier`
const PRODUCT_BOM_LIST = `${PRODUCT_BOM}/list-hpp`
const PRODUCT_BOM_DETAIL = `${PRODUCT_SERVICE}/product-bom-detail`
const MODIFIER_BULK_INSERT = `${PRODUCT_SERVICE}/product/modifier/raw-material/bulk-insert`
const MODIFIER_DETAIL = `${PRODUCT_SERVICE}/product/modifier/raw-material/list`
const MODIFIER = `${PRODUCT_SERVICE}/product/modifier/raw-material`
const MODIFIER_BULK_UPDATE = `${MODIFIER}/bulk-update`

export const getModifierBomList = (body: typeof initialFilter): Promise<ModifierBomResponse> => {
  return axios
    .post(`${PRODUCT_BOM_LIST}`, body)
    .then((d: AxiosResponse<ModifierBomResponse>) => d.data)
}

export const createBomProduct = (body: any): Promise<BaseResponse<any>> => {
  return axios.post(PRODUCT_BOM, body).then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const getModifierDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(MODIFIER_DETAIL, body)
    .then((d: AxiosResponse<ModifierBomDetailResponse>) => d.data)
}

export const updateBulkModifier = (body: any): Promise<BaseResponse<any>> => {
  return axios.put(MODIFIER_BULK_UPDATE, body).then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

// details
export const insertBulkModifierBom = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(MODIFIER_BULK_INSERT, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const updateBomProductDetail = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_BOM_DETAIL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const deleteModifierRawMaterial = (id: string): Promise<BaseResponse<any>> => {
  return axios.delete(`${MODIFIER}/${id}`).then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}
