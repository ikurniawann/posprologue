import { DiscountQueryResponse, DiscountRequest, FilterTransaction, Transaction, TransactionQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

const TRANSACTION_API_URL = '/transaction-services'
const GET_TRANSACTION = '/transaction/list'
const GET_TRANSACTION_BY_ID_URL = '/transaction'
const APPLY_DISCOUNT = GET_TRANSACTION_BY_ID_URL+'/discount'


const getTransactions = (
  body: BaseRequest<FilterTransaction>
): Promise<TransactionQueryResponse> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_TRANSACTION}`, body)
    .then((d: AxiosResponse<TransactionQueryResponse>) => d.data)
}

const createTransaction = (body: Transaction): Promise<BaseResponse<TransactionQueryResponse>> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_TRANSACTION_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<TransactionQueryResponse>>) => d.data)
}

const applyDiscount = (body: DiscountRequest): Promise<BaseResponse<DiscountQueryResponse>> => {
  return axios
    .post(`${TRANSACTION_API_URL}${APPLY_DISCOUNT}`, body)
    .then((d: AxiosResponse<BaseResponse<DiscountQueryResponse>>) => d.data)
}


export {getTransactions, createTransaction, applyDiscount}