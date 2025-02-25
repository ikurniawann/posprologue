import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  CreatePrinter,
  FilterPrinter,
  Printer,
  PrinterResponse
} from './_models'

const GET_PRINTER_LIST = '/transaction-services/printer-config/list'
const UPDATE_PRINTER_STATUS = '/transaction-services/printer-config/is-active'
const UPDATE_PRINTER_IS_MAIN = '/transaction-services/printer-config/is-main'
const CREATE_PRINTER = '/transaction-services/printer-config'
const UPDATE_PRINTER = '/transaction-services/printer-config'
const GET_DETAIL_PRINTER = '/transaction-services/printer-config'
const DELETE_PRINTER = '/transaction-services/printer-config'

const getPrinters = (body: BaseRequest<FilterPrinter>): Promise<BaseResponse<Array<Printer>>> => {
  return axios
    .post(`${GET_PRINTER_LIST}`, body)
    .then((d: AxiosResponse<BaseResponse<Array<Printer>>>) => d.data)
}

const updatePrinterStatus = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .put(`${UPDATE_PRINTER_STATUS}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updatePrinterIsMain = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .put(`${UPDATE_PRINTER_IS_MAIN}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deletePrinter = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${DELETE_PRINTER}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const getPrinterById = (id: string | undefined): Promise<BaseResponse<Printer>> => {
  return axios
    .get(`${GET_DETAIL_PRINTER}/${id}`)
    .then((d: AxiosResponse<BaseResponse<Printer>>) => d.data)
}

const createPrinter = (body: CreatePrinter): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CREATE_PRINTER}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updatePrinter = (id: string, body: CreatePrinter): Promise<BaseResponse<any>> => {
  return axios
    .put(`${UPDATE_PRINTER}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  deletePrinter, getPrinters,
  updatePrinterStatus,
  getPrinterById,
  createPrinter,
  updatePrinter,
  updatePrinterIsMain
}

