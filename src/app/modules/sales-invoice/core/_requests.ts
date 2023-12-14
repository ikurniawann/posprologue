import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterSalesInvoice, SalesInvoiceQueryResponse, SalesInvoice, UGridInvoiceQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_INVOICE = '/invoice/list'
const GET_INVOICE_BY_ID_URL = '/invoice'
const GET_INVOICE_PAYMENT_BY_ID_URL = '/invoice-payment'
const GET_INVOICE_U_GRID_BY_ID_URL = '/u-grid'

const getSalesInvoices = (
  body: BaseRequest<FilterSalesInvoice>
): Promise<SalesInvoiceQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_INVOICE}`, body)
    .then((d: AxiosResponse<SalesInvoiceQueryResponse>) => d.data)
}

const getSalesInvoiceById = (id: string | undefined): Promise<BaseResponse<SalesInvoice>> => {
  return axios
    .get(`${ACCOUNTING_API_URL}${GET_INVOICE_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<SalesInvoice>>) => d.data)
}

const createSalesInvoice = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_INVOICE_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateSalesInvoice = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${ACCOUNTING_API_URL}${GET_INVOICE_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteSalesInvoice = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${ACCOUNTING_API_URL}${GET_INVOICE_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const createSalesInvoicePayment = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_INVOICE_PAYMENT_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const getUGridInvoices = (
  body: FilterSalesInvoice
): Promise<UGridInvoiceQueryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_INVOICE_BY_ID_URL}${GET_INVOICE_U_GRID_BY_ID_URL}`, body)
    .then((d: AxiosResponse<UGridInvoiceQueryResponse>) => d.data)
}

export {getSalesInvoices, createSalesInvoice, getSalesInvoiceById, updateSalesInvoice, deleteSalesInvoice, createSalesInvoicePayment, getUGridInvoices}