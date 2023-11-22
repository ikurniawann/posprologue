import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterGeneralLedger, GeneralLedgerQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_JOURNAL_HISTORY = '/transaction-journal/list'

const getGeneralLedgers = (
  body: BaseRequest<FilterGeneralLedger>
): Promise<GeneralLedgerQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_JOURNAL_HISTORY}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<GeneralLedgerQueryResponse>) => d.data)
}

export {getGeneralLedgers}