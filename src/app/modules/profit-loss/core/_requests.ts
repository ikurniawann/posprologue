import { FilterProfitLoss, ProfitLossQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_GENERAL_LEDGER = '/transaction-journal/general-ledger'

const getProfitLosss = (
  body: FilterProfitLoss
): Promise<ProfitLossQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_GENERAL_LEDGER}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<ProfitLossQueryResponse>) => d.data)
}

export {getProfitLosss}