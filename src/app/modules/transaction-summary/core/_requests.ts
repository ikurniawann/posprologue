import {axios} from '@/_metronic/helpers/network/Axios'
import {TransactionSummary, TransactionSummaryFilter, TransactionSummaryResponse} from './_model'
import {AxiosResponse} from 'axios'

const REPORT_API_URL = '/report-services'
const GET_TRANSACTION_SUMMARY = `${REPORT_API_URL}/dashboard/transaction-summary`
const GET_EXPORT_TRANSACTION_SUMMARY_EXCEL = `${REPORT_API_URL}/dashboard/transaction-summary/excel`

const getTransactionSummary = (body: TransactionSummaryFilter) => {
  return axios
    .post(GET_TRANSACTION_SUMMARY, body)
    .then((d: AxiosResponse<TransactionSummaryResponse>) => d.data)
  }

    // axios with rsponse blob
    const exportTransactionSummary = (body: any): Promise<any> => {
      return axios
        .post(`${GET_EXPORT_TRANSACTION_SUMMARY_EXCEL}`, body, {
          responseType: 'blob',
          })
        .then((d: AxiosResponse<any>) => d)
    }
    
export {getTransactionSummary, exportTransactionSummary}
