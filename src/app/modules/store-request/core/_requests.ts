import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {
  FilterRawMaterialPriceHasMapping,
  FilterStoreRequest,
  RawMaterialPriceHasMappingQueryResponse,
  StoreRequestDetail,
  StoreRequestQueryResponse,
} from './_models'

const PRODUCT_API_URL = '/product-services'
const GET_STORE_REQUEST_LIST = '/store-request/list'
const GET_RAW_MATERIAL_PRICE_HAS_MAPPING_LIST = '/raw-material/price/list-has-mapping'
const GET_STORE_REQUEST_BY_ID_URL = '/store-request'
const GET_STORE_REQUEST_DETAIL_BY_ID_URL = '/transfer-detail-raw-material'
const CREATE_STORE_REQUEST_DETAIL = '/store-request-detail'

const getRawMaterialPriceHasMapping = (
  body: BaseRequest<FilterRawMaterialPriceHasMapping>
): Promise<RawMaterialPriceHasMappingQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_RAW_MATERIAL_PRICE_HAS_MAPPING_LIST}`, body)
    .then((d: AxiosResponse<RawMaterialPriceHasMappingQueryResponse>) => d.data)
}

const getStoreRequests = (
  body: BaseRequest<FilterStoreRequest>
): Promise<StoreRequestQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_STORE_REQUEST_LIST}`, body)
    .then((d: AxiosResponse<StoreRequestQueryResponse>) => d.data)
}

const getStoreRequestById = (id: string | undefined): Promise<BaseResponse<StoreRequestDetail>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<StoreRequestDetail>>) => d.data)
}

const createStoreRequest = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateStoreRequest = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}/update`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequest = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}/delete-with-child`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequestWithChild = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_STORE_REQUEST_BY_ID_URL}/delete-all-details/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const createStoreRequestDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${CREATE_STORE_REQUEST_DETAIL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateStoreRequestDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${CREATE_STORE_REQUEST_DETAIL}/update`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequestDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${CREATE_STORE_REQUEST_DETAIL}/delete`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createStoreRequest,
  createStoreRequestDetail,
  deleteStoreRequest,
  deleteStoreRequestDetail,
  deleteStoreRequestWithChild,
  getRawMaterialPriceHasMapping,
  getStoreRequestById,
  getStoreRequests,
  updateStoreRequest,
  updateStoreRequestDetail,
}
