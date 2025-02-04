import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  FilterTransactionHistory,
  TransactionDetail,
  TransactionHistoryQueryResponse
} from './_models'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const TRANSACTION_API_URL = '/transaction-services'
const GET_TRANSACTION_HISTORY_LIST = '/transaction/list'
const GET_TRANSACTION_HISTORY_BY_ID_URL = '/transaction'
const GET_TRANSACTION_CANCEL_BY_ID_URL = '/transaction/cancel'
const GET_TRANSACTION_HISTORY_EXPORT_URL = '/excel/export/transaction'
const IAM_USER_DETAIL_URL = `/authorization/authentication/iam-access/menu`
const GET_TRANSACTION_HISTORY_WITH_PRODUCT_EXPORT_URL = `/report-services/dashboard/transactions`

const getTransactionHistory = (body: BaseRequest<FilterTransactionHistory>): Promise<TransactionHistoryQueryResponse> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_TRANSACTION_HISTORY_LIST}`, body)
    .then((d: AxiosResponse<TransactionHistoryQueryResponse>) => d.data)
}

const getTransactionById = (id: string | undefined): Promise<BaseResponse<TransactionDetail>> => {
  return axios
    .get(`${TRANSACTION_API_URL}${GET_TRANSACTION_HISTORY_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<TransactionDetail>>) => d.data)
}

const getIamAccessById = (id: string | undefined): Promise<BaseResponse<any>> => {
  return axios
    .get(`${IAM_USER_DETAIL_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

// axios with rsponse blob
const exportTransaction = (body: any): Promise<any> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_TRANSACTION_HISTORY_EXPORT_URL}`, body, {
			responseType: 'blob',
		  })
    .then((d: AxiosResponse<any>) => d)
}

// axios with rsponse blob
const exportTransactionWithProduct = (body: any): Promise<any> => {
  return axios
    .post(`${GET_TRANSACTION_HISTORY_WITH_PRODUCT_EXPORT_URL}`, body, {
			responseType: 'blob',
		  })
    .then((d: AxiosResponse<any>) => d)
}

// const updateTransfer = (body: any): Promise<BaseResponse<any>> => {
//   return axios
//     .put(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/update`, body)
//     .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
// }

const voidTransaction = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .put(`${TRANSACTION_API_URL}${GET_TRANSACTION_CANCEL_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

// const updateTransfer = (body: any): Promise<BaseResponse<any>> => {
//   return axios
//     .put(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/update`, body)
//     .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
// }

export {
  getTransactionHistory,
  getTransactionById,
  exportTransaction,
  exportTransactionWithProduct,
  voidTransaction,
  getIamAccessById
}
