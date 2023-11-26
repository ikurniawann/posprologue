import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {
  FilterRawMaterialPriceHasMapping,
  FilterTransfer,
  RawMaterialPriceHasMappingQueryResponse,
  TransferDetail,
  TransferQueryResponse,
} from './_models'
import {TOKEN} from '../../auth'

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

const getTransfers = (body: BaseRequest<FilterTransfer>): Promise<TransferQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_TRANSFER_LIST}`, body)
    .then((d: AxiosResponse<TransferQueryResponse>) => d.data)
}

const getTransferById = (id: string | undefined): Promise<BaseResponse<TransferDetail>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<TransferDetail>>) => d.data)
}

const createTransfer = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateTransfer = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/update`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteTransfer = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/delete`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteTransferWithChild = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/delete-with-details/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const createTransferDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_TRANSFER_DETAIL_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateTransferDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_TRANSFER_DETAIL_BY_ID_URL}/update`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteTransferDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_TRANSFER_DETAIL_BY_ID_URL}/delete`, {data: body})
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createTransfer,
  createTransferDetail,
  deleteTransfer,
  deleteTransferDetail,
  deleteTransferWithChild,
  getRawMaterialPriceHasMapping,
  getTransferById,
  getTransfers,
  updateTransfer,
  updateTransferDetail,
}
