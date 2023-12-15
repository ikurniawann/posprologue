import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterReportByProduct, ReportByProduct, ReportByProductQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const REPORT_API_URL = '/report-services'
const GET_REPORT_BY_PRODUCTS = '/dashboard/product'

const getReportByProducts = (
  body: FilterReportByProduct
): Promise<ReportByProductQueryResponse> => {
  return axios
    .post(`${REPORT_API_URL}${GET_REPORT_BY_PRODUCTS}`, body)
    .then((d: AxiosResponse<ReportByProductQueryResponse>) => d.data)
}

export {getReportByProducts}