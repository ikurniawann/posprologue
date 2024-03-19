import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterVoucher, VoucherQueryResponse, Voucher } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const CRM_API_URL = '/crm-services'
const GET_VOUCHER = '/voucher/list'
const GET_VOUCHER_BY_ID_URL = '/voucher'

const getVouchers = (
  body: BaseRequest<FilterVoucher>
): Promise<VoucherQueryResponse> => {
  return axios
    .post(`${CRM_API_URL}${GET_VOUCHER}`, body)
    .then((d: AxiosResponse<VoucherQueryResponse>) => d.data)
}

const getVoucherById = (id: string | undefined): Promise<BaseResponse<Voucher>> => {
  return axios
    .get(`${CRM_API_URL}${GET_VOUCHER_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<Voucher>>) => d.data)
}

const createVoucher = (body: Voucher): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CRM_API_URL}${GET_VOUCHER_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateVoucher = (id: string, body: Voucher): Promise<BaseResponse<any>> => {
  return axios
    .put(`${CRM_API_URL}${GET_VOUCHER_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteVoucher = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${CRM_API_URL}${GET_VOUCHER_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getVouchers, createVoucher, getVoucherById, updateVoucher, deleteVoucher}