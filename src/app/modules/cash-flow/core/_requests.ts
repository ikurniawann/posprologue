import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterCashFlow, CashFlowQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_CASH_FLOW = '/cash-flow'
const GET_CASH_FLOW_SUMMARY = '/cash-flow/summary'

const getCashFlows = (
  body: FilterCashFlow
): Promise<CashFlowQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_CASH_FLOW_SUMMARY}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<CashFlowQueryResponse>) => d.data)
}

export {getCashFlows}