import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterVoucherCategory, VoucherCategoryQueryResponse, VoucherCategory } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const CRM_API_URL = '/crm-services'
const GET_VOUCHER_CATEGORY = '/voucher/category/list'
const GET_VOUCHER_CATEGORY_BY_ID_URL = '/voucher/category'

const getVoucherCategorys = (
  body: BaseRequest<FilterVoucherCategory>
): Promise<VoucherCategoryQueryResponse> => {
  return axios
    .post(`${CRM_API_URL}${GET_VOUCHER_CATEGORY}`, body)
    .then((d: AxiosResponse<VoucherCategoryQueryResponse>) => d.data)
}

const getVoucherCategoryById = (id: string | undefined): Promise<BaseResponse<VoucherCategory>> => {
  return axios
    .get(`${CRM_API_URL}${GET_VOUCHER_CATEGORY_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<VoucherCategory>>) => d.data)
}

const createVoucherCategory = (body: VoucherCategory): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CRM_API_URL}${GET_VOUCHER_CATEGORY_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateVoucherCategory = (id: string, body: VoucherCategory): Promise<BaseResponse<any>> => {
  return axios
    .put(`${CRM_API_URL}${GET_VOUCHER_CATEGORY_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteVoucherCategory = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${CRM_API_URL}${GET_VOUCHER_CATEGORY_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getVoucherCategorys, createVoucherCategory, getVoucherCategoryById, updateVoucherCategory, deleteVoucherCategory}