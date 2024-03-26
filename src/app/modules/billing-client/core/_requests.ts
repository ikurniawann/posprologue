import {axios} from '@/_metronic/helpers/network/Axios'
import {FilteReportBillingClient, ReportBillingClientResponse} from './_models'

const REPORT_URL = '/report-services'
const GET_REPORT_BILLING_CLIENT = '/billing/report'

const getReportByOutlets = (body: FilteReportBillingClient): Promise<ReportBillingClientResponse> => {
  return axios.post(`${REPORT_URL}${GET_REPORT_BILLING_CLIENT}`, body).then((d) => d.data)
}

export {getReportByOutlets}
