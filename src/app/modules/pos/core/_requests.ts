import { Transaction, TransactionQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const TRANSACTION_API_URL = '/transaction-services'
const GET_TRANSACTION = '/transaction'

const createTransaction = (body: Transaction): Promise<BaseResponse<TransactionQueryResponse>> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_TRANSACTION}`, body)
    .then((d: AxiosResponse<BaseResponse<TransactionQueryResponse>>) => d.data)
}


export {createTransaction}