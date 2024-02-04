import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterVoucherCategory, VoucherCategoryQueryResponse, VoucherCategory } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const OUTET_API_URL = '/outlet-services'
const GET_CUSTOMER = '/customer/list'
const GET_CUSTOMER_BY_ID_URL = '/customer'

const getVoucherCategorys = (
  body: BaseRequest<FilterVoucherCategory>
): Promise<VoucherCategoryQueryResponse> => {
  return axios
    .post(`${OUTET_API_URL}${GET_CUSTOMER}`, body)
    .then((d: AxiosResponse<VoucherCategoryQueryResponse>) => d.data)
}

const getVoucherCategoryById = (id: string | undefined): Promise<BaseResponse<VoucherCategory>> => {
  return axios
    .get(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<VoucherCategory>>) => d.data)
}

const createVoucherCategory = (body: VoucherCategory): Promise<BaseResponse<any>> => {
  return axios
    .post(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateVoucherCategory = (id: string, body: VoucherCategory): Promise<BaseResponse<any>> => {
  return axios
    .put(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteVoucherCategory = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${OUTET_API_URL}${GET_CUSTOMER_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getVoucherCategorys, createVoucherCategory, getVoucherCategoryById, updateVoucherCategory, deleteVoucherCategory}