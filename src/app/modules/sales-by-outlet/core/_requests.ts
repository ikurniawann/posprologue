import {axios} from '@/_metronic/helpers/network/Axios'
import {FilterSalesByOutlet, SalesByOutletResponse} from './_models'

const REPORT_URL = '/report-services'
const GET_REPORT_SALES_BY_OUTLET = '/dashboard/outlet-transaction'
const EXPORT_REPORT_SALES_BY_OUTLET = `${REPORT_URL}${GET_REPORT_SALES_BY_OUTLET}/excel`

const getReportByOutlets = (body: FilterSalesByOutlet): Promise<SalesByOutletResponse> => {
  return axios.post(`${REPORT_URL}${GET_REPORT_SALES_BY_OUTLET}`, body).then((d) => d.data)
}

const exportReportByOutlets = (body: FilterSalesByOutlet): Promise<any> => {
  return axios.post(EXPORT_REPORT_SALES_BY_OUTLET, body, {responseType: 'blob'}).then((d) => d)
}

export {getReportByOutlets, exportReportByOutlets}
