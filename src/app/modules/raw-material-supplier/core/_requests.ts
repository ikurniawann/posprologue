import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { FilterSupplier, Supplier, SupplierQueryResponse } from './_models'

const PRODUCT_API_URL = '/product-services'
const GET_SUPPLIER_LIST = '/production-raw-material/supplier/list'
const GET_SUPPLIER_BY_ID_URL = 'production-raw-material/supplier'

const getSuppliers = (
  body: BaseRequest<FilterSupplier>
): Promise<SupplierQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_SUPPLIER_LIST}`, body)
    .then((d: AxiosResponse<SupplierQueryResponse>) => d.data)
}

const getSupplierById = (id: string | undefined): Promise<BaseResponse<Supplier>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_SUPPLIER_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<Supplier>>) => d.data)
}

const createSupplier = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_SUPPLIER_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateSupplier = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_SUPPLIER_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteSupplier = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_SUPPLIER_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createSupplier, deleteSupplier, getSuppliers,
  getSupplierById, updateSupplier
}
