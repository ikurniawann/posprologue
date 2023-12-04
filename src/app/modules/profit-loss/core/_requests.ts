import { FilterProfitLoss, ProfitLossQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_PROFIT_LOSS = '/profit-loss'

const getProfitLosss = (
  body: FilterProfitLoss
): Promise<ProfitLossQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_PROFIT_LOSS}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<ProfitLossQueryResponse>) => d.data)
}

export {getProfitLosss}