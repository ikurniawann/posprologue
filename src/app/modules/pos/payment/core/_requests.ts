import { Payment, PaymentQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const TRANSACTION_API_URL = '/transaction-services'
const GET_PAYMENT = '/transaction/payment'

const createPayment = (body: Payment): Promise<BaseResponse<PaymentQueryResponse>> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_PAYMENT}`, body)
    .then((d: AxiosResponse<BaseResponse<PaymentQueryResponse>>) => d.data)
}


export {createPayment}