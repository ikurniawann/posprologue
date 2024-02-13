import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  FilterClosingShiftHistory,
  TransactionDetail,
  ClosingShiftHistoryQueryResponse
} from './_models'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const TRANSACTION_API_URL = '/transaction-services'
const GET_TRANSACTION_HISTORY_LIST = '/transaction/list'
const GET_TRANSACTION_HISTORY_BY_ID_URL = '/transaction'

const getClosingShiftHistory = (body: BaseRequest<FilterClosingShiftHistory>): Promise<ClosingShiftHistoryQueryResponse> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_TRANSACTION_HISTORY_LIST}`, body)
    .then((d: AxiosResponse<ClosingShiftHistoryQueryResponse>) => d.data)
}

const getTransactionById = (id: string | undefined): Promise<BaseResponse<TransactionDetail>> => {
  return axios
    .get(`${TRANSACTION_API_URL}${GET_TRANSACTION_HISTORY_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<TransactionDetail>>) => d.data)
}

// const updateTransfer = (body: any): Promise<BaseResponse<any>> => {
//   return axios
//     .put(`${PRODUCT_API_URL}${GET_TRANSFER_BY_ID_URL}/update`, body)
//     .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
// }

export {
  getClosingShiftHistory,
  getTransactionById
}

