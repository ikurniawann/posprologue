import {axios} from '@/_metronic/helpers/network/Axios'
import {TransactionSummary, TransactionSummaryFilter, TransactionSummaryResponse} from './_model'
import {AxiosResponse} from 'axios'

const REPORT_API_URL = '/report-services'
const GET_TRANSACTION_SUMMARY = `${REPORT_API_URL}/dashboard/transaction-summary`

const getTransactionSummary = (body: TransactionSummaryFilter) =>
  axios
    .post(GET_TRANSACTION_SUMMARY, body)
    .then((d: AxiosResponse<TransactionSummaryResponse>) => d.data)

export {getTransactionSummary}
