import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterJournalHistory, JournalHistoryQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_JOURNAL_HISTORY = '/transaction-journal/list'

const getJournalHistorys = (
  body: BaseRequest<FilterJournalHistory>
): Promise<JournalHistoryQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_JOURNAL_HISTORY}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<JournalHistoryQueryResponse>) => d.data)
}

export {getJournalHistorys}