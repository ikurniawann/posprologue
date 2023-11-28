import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterChartofAccount, ChartofAccountQueryResponse, ChartofAccount } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_CHART_OF_ACCOUNT = '/coa-brand/list'
const GET_CHART_OF_ACCOUNT_BY_ID_URL = '/coa-brand'

const getChartofAccounts = (
  body: BaseRequest<FilterChartofAccount>
): Promise<ChartofAccountQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_CHART_OF_ACCOUNT}`, body, 
      {
        headers: {
          'is-all-language': '1',
        },
      }
    )
    .then((d: AxiosResponse<ChartofAccountQueryResponse>) => d.data)
}

const getChartofAccountById = (id: string | undefined): Promise<BaseResponse<ChartofAccount>> => {
  return axios
    .get(`${ACCOUNTING_API_URL}${GET_CHART_OF_ACCOUNT_BY_ID_URL}/${id}`, 
      {
        headers: {
          'is-all-language': '1',
        },
      }
    )
    .then((d: AxiosResponse<BaseResponse<ChartofAccount>>) => d.data)
}

const createChartofAccount = (body: ChartofAccount): Promise<BaseResponse<any>> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_CHART_OF_ACCOUNT_BY_ID_URL}`, body,
      {
        headers: {
          'is-all-language': '1',
        },
      }
    )
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateChartofAccount = (id: string, body: ChartofAccount): Promise<BaseResponse<any>> => {
  return axios
    .put(`${ACCOUNTING_API_URL}${GET_CHART_OF_ACCOUNT_BY_ID_URL}/${id}`, body,
      {
        headers: {
          'is-all-language': '1',
        },
      }
    )
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteChartofAccount = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${ACCOUNTING_API_URL}${GET_CHART_OF_ACCOUNT_BY_ID_URL}/${id}`,
      {
        headers: {
          'is-all-language': '1',
        },
      }
    )
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getChartofAccounts, createChartofAccount, getChartofAccountById, updateChartofAccount, deleteChartofAccount}