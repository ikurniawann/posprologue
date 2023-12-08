import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  FilterTransactionHistory,
  TransactionHistoryQueryResponse
} from './_models'

const TRANSACTION_API_URL = '/transaction-services'
const GET_TRANSACTION_HISTORY_LIST = '/transaction/list'
const GET_TRANSACTION_HISTORY_BY_ID_URL = '/transaction/list'

const getTransactionHistory = (body: BaseRequest<FilterTransactionHistory>): Promise<TransactionHistoryQueryResponse> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_TRANSACTION_HISTORY_LIST}`, body)
    .then((d: AxiosResponse<TransactionHistoryQueryResponse>) => d.data)
}

// const getTransferById = (id: string | undefined): Promise<BaseResponse<TransferDetail>> => {
//   return axios
//     .get(`${TRANSACTION_API_URL}${GET_TRANSACTION_HISTORY_BY_ID_URL}/detail/${id}`)
//     .then((d: AxiosResponse<BaseResponse<TransferDetail>>) => d.data)
// }

// const updateTransfer = (body: any): Promise<BaseResponse<any>> => {
//   return axios
//     .put(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/update`, body)
//     .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
// }

export {
  getTransactionHistory
}

