import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { KpiEmployeeQueryResponse, FilterReportKpiSummary, ReportKpiSummary, FilterKpiEmployee, FilterKpiRevenueStream, KpiRevenueStreamQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const REPORT_API_URL =  '/report-services'
const GET_REPORT_KPI_EMPLOYEE_SUMMARY = '/dashboard/kpi-employee-summary'
const GET_LIST_KPI_EMPLOYEE = '/dashboard/kpi-employee'
const GET_REVENUE_STREAM_OUTLET = '/dashboard/revenue-stream/outlet'
const GET_REVENUE_STREAM_CITY = '/dashboard/revenue-stream/city'
const GET_REVENUE_STREAM_AREA = '/dashboard/revenue-stream/area'
const GET_REVENUE_STREAM_RATING = '/dashboard/revenue-stream/rating'

const getKpiEmployees = (
  body: FilterKpiEmployee
): Promise<KpiEmployeeQueryResponse> => {
  return axios
    .post(`${REPORT_API_URL}${GET_LIST_KPI_EMPLOYEE}`, body)
    .then((d: AxiosResponse<KpiEmployeeQueryResponse>) => d.data)
}

const getReportKpiEmployeeSummary = (body: FilterReportKpiSummary): Promise<BaseResponse<ReportKpiSummary>> => {
  return axios
    .post(`${REPORT_API_URL}${GET_REPORT_KPI_EMPLOYEE_SUMMARY}`, body)
    .then((d: AxiosResponse<BaseResponse<ReportKpiSummary>>) => d.data)
}

const getRevenueStreamOutlet = (
  body: FilterKpiRevenueStream
): Promise<KpiRevenueStreamQueryResponse> => {
  return axios
    .post(`${REPORT_API_URL}${GET_REVENUE_STREAM_OUTLET}`, body)
    .then((d: AxiosResponse<KpiRevenueStreamQueryResponse>) => d.data)
}

const getRevenueStreamCity = (
  body: FilterKpiRevenueStream
): Promise<KpiRevenueStreamQueryResponse> => {
  return axios
    .post(`${REPORT_API_URL}${GET_REVENUE_STREAM_CITY}`, body)
    .then((d: AxiosResponse<KpiRevenueStreamQueryResponse>) => d.data)
}

const getRevenueStreamArea = (
  body: FilterKpiRevenueStream
): Promise<KpiRevenueStreamQueryResponse> => {
  return axios
    .post(`${REPORT_API_URL}${GET_REVENUE_STREAM_AREA}`, body)
    .then((d: AxiosResponse<KpiRevenueStreamQueryResponse>) => d.data)
}

const getRevenueStreamRating = (
  body: FilterKpiRevenueStream
): Promise<KpiRevenueStreamQueryResponse> => {
  return axios
    .post(`${REPORT_API_URL}${GET_REVENUE_STREAM_RATING}`, body)
    .then((d: AxiosResponse<KpiRevenueStreamQueryResponse>) => d.data)
}

export {getKpiEmployees, getReportKpiEmployeeSummary, getRevenueStreamArea, getRevenueStreamCity, getRevenueStreamOutlet, getRevenueStreamRating}