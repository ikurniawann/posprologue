import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterForecastTargetSales, ForecastTargetSalesQueryResponse, ForecastTargetSales } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const OUTET_API_URL = '/outlet-services'
const GET_FORECAST_TARGET_SALES = '/outlet/forecast-sm-config/list'
const GET_FORECAST_TARGET_SALES_BY_ID_URL = '/outlet/forecast-sm-config'
const GET_FORECAST_TARGET_SALES_IMPORT_URL = '/outlet/forecast-sm-config/excel'

const getForecastTargetSales = (
  body: BaseRequest<FilterForecastTargetSales>
): Promise<ForecastTargetSalesQueryResponse> => {
  return axios
    .post(`${OUTET_API_URL}${GET_FORECAST_TARGET_SALES}`, body)
    .then((d: AxiosResponse<ForecastTargetSalesQueryResponse>) => d.data)
}

const getForecastTargetSalesById = (id: string | undefined): Promise<BaseResponse<ForecastTargetSales>> => {
  return axios
    .get(`${OUTET_API_URL}${GET_FORECAST_TARGET_SALES_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<ForecastTargetSales>>) => d.data)
}

const createForecastTargetSales = (body: ForecastTargetSales): Promise<BaseResponse<any>> => {
  return axios
    .post(`${OUTET_API_URL}${GET_FORECAST_TARGET_SALES_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateForecastTargetSales = (id: string, body: ForecastTargetSales): Promise<BaseResponse<any>> => {
  return axios
    .put(`${OUTET_API_URL}${GET_FORECAST_TARGET_SALES_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteForecastTargetSales = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${OUTET_API_URL}${GET_FORECAST_TARGET_SALES_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const importForecastTargetSales = (file: File) => {
  const body = new FormData()
  body.append('file', file)
  return axios
    .post(`${OUTET_API_URL}${GET_FORECAST_TARGET_SALES_IMPORT_URL}`, body, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then((d: any) => d.data)
}

export {getForecastTargetSales, createForecastTargetSales, getForecastTargetSalesById, updateForecastTargetSales, deleteForecastTargetSales, importForecastTargetSales}