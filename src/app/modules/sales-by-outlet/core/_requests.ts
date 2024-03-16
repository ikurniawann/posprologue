import { axios } from '@/_metronic/helpers/network/Axios'
import { FilterSalesByOutlet, SalesByOutletResponse } from './_models'

const REPORT_URL = '/report-services'
const GET_REPORT_SALES_BY_OUTLET = '/dashboard/outlet-transaction'

const getReportByOutlets = (body: FilterSalesByOutlet): Promise<SalesByOutletResponse> => {
  return axios.post(`${REPORT_URL}${GET_REPORT_SALES_BY_OUTLET}`, body).then((d) => d.data)
}

export { getReportByOutlets }
