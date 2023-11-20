import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { FilterTransfer, Transfer, TransferQueryResponse } from './_models'

const PRODUCT_API_URL = '/product-services'
const GET_TRANSFER_LIST = '/transfer-raw-material/list'
const GET_TRANSFER_BY_ID_URL = 'transfer-raw-material'

const getTransfers = (body: BaseRequest<FilterTransfer>): Promise<TransferQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_TRANSFER_LIST}`, body)
    .then((d: AxiosResponse<TransferQueryResponse>) => d.data)
}

const getTransferById = (id: string | undefined): Promise<BaseResponse<Transfer>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<Transfer>>) => d.data)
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
    .put(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/delete`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteTransferWithChild = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/delete-with-details/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createTransfer,
  deleteTransfer,
  deleteTransferWithChild,
  getTransferById,
  getTransfers,
  updateTransfer
}

