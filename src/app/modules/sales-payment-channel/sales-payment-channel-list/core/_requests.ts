import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterReportByPaymentChannel, ReportByPaymentChannel, ReportByPaymentChannelQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const REPORT_API_URL = '/report-services'
const GET_REPORT_BY_PAYMENT_CHANNEL = '/dashboard/payment'

const getReportByPaymentChannel = (
  body: FilterReportByPaymentChannel
): Promise<ReportByPaymentChannelQueryResponse> => {
  return axios
    .post(`${REPORT_API_URL}${GET_REPORT_BY_PAYMENT_CHANNEL}`, body)
    .then((d: AxiosResponse<ReportByPaymentChannelQueryResponse>) => d.data)
}

export {getReportByPaymentChannel}