import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterPaymentChannel, PaymentChannelQueryResponse, PaymentChannel } from './_model_payment_methods'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const TRANSACTION_API_URL = '/transaction-services'
const GET_PAYMENT_CHANNEL = '/payment/channel/list'
const GET_PAYMENT_CHANNEL_BY_ID_URL = '/payment/channel'

const getPaymentChannels = (
  body: BaseRequest<FilterPaymentChannel>
): Promise<PaymentChannelQueryResponse> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_PAYMENT_CHANNEL}`, body)
    .then((d: AxiosResponse<PaymentChannelQueryResponse>) => d.data)
}

const getPaymentChannelById = (id: string | undefined): Promise<BaseResponse<PaymentChannel>> => {
  return axios
    .get(`${TRANSACTION_API_URL}${GET_PAYMENT_CHANNEL_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<PaymentChannel>>) => d.data)
}

const createPaymentChannel = (body: PaymentChannel): Promise<BaseResponse<any>> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_PAYMENT_CHANNEL_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}


export {getPaymentChannels, createPaymentChannel, getPaymentChannelById}