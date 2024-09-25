import {axios} from '@/_metronic/helpers/network/Axios'
import {ReportTopProductFilter, ReportTopProductResponse} from './_model'
import {AxiosResponse} from 'axios'

const REPORT_API_URL = '/report-services'
const GET_REPORT_TOP_PRODUCT = `${REPORT_API_URL}/dashboard/top-product`

const getReportTopProducts = (body: ReportTopProductFilter) =>
  axios
    .post(GET_REPORT_TOP_PRODUCT, body)
    .then((d: AxiosResponse<ReportTopProductResponse>) => d.data)

export {getReportTopProducts}
