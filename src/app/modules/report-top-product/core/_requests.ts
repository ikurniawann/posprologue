import {axios} from '@/_metronic/helpers/network/Axios'
import {ReportTopProductFilter, ReportTopProductResponse} from './_model'
import {AxiosResponse} from 'axios'

const REPORT_API_URL = '/report-services'
const GET_REPORT_TOP_PRODUCT = `${REPORT_API_URL}/dashboard/top-product`
const EXPORT_REPORT_TOP_PRODUCT = `${REPORT_API_URL}/dashboard/top-product/excel`

const getReportTopProducts = (body: ReportTopProductFilter) =>
  axios
    .post(GET_REPORT_TOP_PRODUCT, body)
    .then((d: AxiosResponse<ReportTopProductResponse>) => d.data)

    const exportTopProducts = (body: any): Promise<any> => {
      return axios
        .post(EXPORT_REPORT_TOP_PRODUCT, body, {
          responseType: 'blob',
          })
        .then((d: AxiosResponse<any>) => d)
    }

export {getReportTopProducts, exportTopProducts}
