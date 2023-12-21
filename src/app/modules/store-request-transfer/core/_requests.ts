import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  FilterRawMaterialPriceHasMapping,
  FilterStoreRequestTransfer,
  RawMaterialPriceHasMappingQueryResponse,
  StoreRequestTransferDetail,
  StoreRequestTransferQueryResponse,
} from './_models'

const PRODUCT_API_URL = '/product-services'
const GET_TRANSFER_LIST = '/transfer-raw-material/list'
const GET_RAW_MATERIAL_PRICE_HAS_MAPPING_LIST = '/raw-material/price/list-has-mapping'
const GET_TRANSFER_BY_ID_URL = '/transfer-raw-material'
const GET_TRANSFER_DETAIL_BY_ID_URL = '/transfer-detail-raw-material'

const getRawMaterialPriceHasMapping = (
  body: BaseRequest<FilterRawMaterialPriceHasMapping>
): Promise<RawMaterialPriceHasMappingQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_RAW_MATERIAL_PRICE_HAS_MAPPING_LIST}`, body)
    .then((d: AxiosResponse<RawMaterialPriceHasMappingQueryResponse>) => d.data)
}

const getStoreRequestTransfers = (
  body: BaseRequest<FilterStoreRequestTransfer>
): Promise<StoreRequestTransferQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_TRANSFER_LIST}`, body)
    .then((d: AxiosResponse<StoreRequestTransferQueryResponse>) => d.data)
}

const getStoreRequestTransferById = (
  id: string | undefined
): Promise<BaseResponse<StoreRequestTransferDetail>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<StoreRequestTransferDetail>>) => d.data)
}

const createStoreRequestTransfer = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const createStoreRequestTransferDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_TRANSFER_DETAIL_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateStoreRequestTransferDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_TRANSFER_DETAIL_BY_ID_URL}/update`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequestTransferDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_TRANSFER_DETAIL_BY_ID_URL}/delete`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateStoreRequestTransfer = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/update`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequestTransfer = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/delete`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteStoreRequestTransferWithChild = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/delete-with-details/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createStoreRequestTransfer,
  createStoreRequestTransferDetail,
  deleteStoreRequestTransfer,
  deleteStoreRequestTransferDetail,
  deleteStoreRequestTransferWithChild,
  getRawMaterialPriceHasMapping,
  getStoreRequestTransferById,
  getStoreRequestTransfers,
  updateStoreRequestTransfer,
  updateStoreRequestTransferDetail
}

