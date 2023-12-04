import { FilterBalanceSheet, BalanceSheetQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_BALANCE_SHEET = '/balance-sheet'

const getBalanceSheets = (
  body: FilterBalanceSheet
): Promise<BalanceSheetQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_BALANCE_SHEET}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<BalanceSheetQueryResponse>) => d.data)
}

export {getBalanceSheets}