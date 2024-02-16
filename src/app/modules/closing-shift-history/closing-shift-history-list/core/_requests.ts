import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  FilterClosingShiftHistory,
  ClosingShiftHistoryQueryResponse
} from './_models'

const TRANSACTION_API_URL = '/transaction-services'
const GET_TRANSACTION_HISTORY_LIST = '/transaction/report-shift/list-transaction'

const getClosingShiftHistory = (body: FilterClosingShiftHistory): Promise<ClosingShiftHistoryQueryResponse> => {
  return axios
    .post(`${TRANSACTION_API_URL}${GET_TRANSACTION_HISTORY_LIST}`, body)
    .then((d: AxiosResponse<ClosingShiftHistoryQueryResponse>) => d.data)
}


export {
  getClosingShiftHistory,
}

