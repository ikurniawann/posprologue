import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { JournalHistory } from '../../journal-history/core/_models'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_JOURNAL_BY_ID_URL = '/transaction-journal'

const getJournalHistoryById = (id: string | undefined): Promise<BaseResponse<JournalHistory>> => {
  return axios
    .get(`${ACCOUNTING_API_URL}${GET_JOURNAL_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<JournalHistory>>) => d.data)
}

const createJournal = (body: JournalHistory): Promise<BaseResponse<any>> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_JOURNAL_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateJournal = (id: string, body: JournalHistory): Promise<BaseResponse<any>> => {
  return axios
    .put(`${ACCOUNTING_API_URL}${GET_JOURNAL_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteJournal = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${ACCOUNTING_API_URL}${GET_JOURNAL_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {createJournal, getJournalHistoryById, updateJournal, deleteJournal}