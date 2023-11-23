import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterGeneralLedger, GeneralLedgerQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_GENERAL_LEDGER = '/transaction-journal/general-ledger'

const getGeneralLedgers = (
  body: FilterGeneralLedger
): Promise<GeneralLedgerQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_GENERAL_LEDGER}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<GeneralLedgerQueryResponse>) => d.data)
}

export {getGeneralLedgers}