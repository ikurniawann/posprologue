import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { FilterReportTransaction, ReportTransactionQueryResponse } from './_models'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const TRANSACTION_API_URL = '/transaction-services'
const GET_TRANSACTION = '/transaction'
const GET_REPORT_TRANSACTION = `${GET_TRANSACTION}/report-shift`
const CLOSE_REPORT_TRANSACTION = `${GET_REPORT_TRANSACTION}/close`

const getReportTransactions = (
  body: FilterReportTransaction
): Promise<ReportTransactionQueryResponse> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_REPORT_TRANSACTION}`, body)
    .then((d: AxiosResponse<ReportTransactionQueryResponse>) => d.data)
}

const closingReportTransaction = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${TRANSACTION_API_URL}${CLOSE_REPORT_TRANSACTION}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getReportTransactions, closingReportTransaction}