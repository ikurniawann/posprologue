import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  FilterRawMaterialPriceHasMapping,
  FilterStoreRequestReceive,
  RawMaterialPriceHasMappingQueryResponse,
  StoreRequestReceiveDetail,
  StoreRequestReceiveQueryResponse,
} from './_models'

const PRODUCT_API_URL = '/product-services'
const GET_STORE_REQUEST_LIST = '/transfer-raw-material/list'
const GET_RAW_MATERIAL_PRICE_HAS_MAPPING_LIST = '/raw-material/price/list-has-mapping'
const GET_STORE_REQUEST_BY_ID_URL = '/transfer-raw-material'
const GET_STORE_REQUEST_DETAIL_BY_ID_URL = '/transfer-detail-raw-material'

const getRawMaterialPriceHasMapping = (
  body: BaseRequest<FilterRawMaterialPriceHasMapping>
): Promise<RawMaterialPriceHasMappingQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_RAW_MATERIAL_PRICE_HAS_MAPPING_LIST}`, body)
    .then((d: AxiosResponse<RawMaterialPriceHasMappingQueryResponse>) => d.data)
}

const getStoreRequestReceives = (
  body: BaseRequest<FilterStoreRequestReceive>
): Promise<StoreRequestReceiveQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_STORE_REQUEST_LIST}`, body)
    .then((d: AxiosResponse<StoreRequestReceiveQueryResponse>) => d.data)
}

const getStoreRequestReceiveById = (id: string | undefined): Promise<BaseResponse<StoreRequestReceiveDetail>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<StoreRequestReceiveDetail>>) => d.data)
}

const createStoreRequestReceive = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateStoreRequestReceive = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}/update`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequestReceive = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}/delete`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequestReceiveWithChild = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}/delete-with-details/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const createStoreRequestReceiveDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_STORE_REQUEST_DETAIL_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateStoreRequestReceiveDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_STORE_REQUEST_DETAIL_BY_ID_URL}/update`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequestReceiveDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_STORE_REQUEST_DETAIL_BY_ID_URL}/delete`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createStoreRequestReceive,
  createStoreRequestReceiveDetail,
  deleteStoreRequestReceive,
  deleteStoreRequestReceiveDetail,
  deleteStoreRequestReceiveWithChild,
  getRawMaterialPriceHasMapping,
  getStoreRequestReceiveById,
  getStoreRequestReceives,
  updateStoreRequestReceive,
  updateStoreRequestReceiveDetail
}

