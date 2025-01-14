import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { FilterReportByProduct, ReportByProductQueryResponse } from './_models'

const REPORT_API_URL = '/report-services'
const GET_REPORT_BY_PRODUCTS = '/dashboard/product'
const GET_SALES_BY_PRODUCT_EXPORT_URL = '/dashboard/product/excel'

const getReportByProducts = (
  body: FilterReportByProduct
): Promise<ReportByProductQueryResponse> => {
  return axios
    .post(`${REPORT_API_URL}${GET_REPORT_BY_PRODUCTS}`, body)
    .then((d: AxiosResponse<ReportByProductQueryResponse>) => d.data)
}

const exportProducts = (body: any): Promise<any> => {
  return axios
    .post(`${REPORT_API_URL}${GET_SALES_BY_PRODUCT_EXPORT_URL}`, body, {
      responseType: 'blob',
      })
    .then((d: AxiosResponse<any>) => d)
}

export { getReportByProducts, exportProducts }
