import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { FilterProductCategory, ProductCategory, ProductQueryResponse } from './_models'

const PRODUCT_API_URL = '/product-services'
const GET_PRODUCT_CATEGORY = '/product/category/list'
const GET_PRODUCT_CATEGORY_BY_ID_URL = '/product/category'

const getProductCategories = (
  body: BaseRequest<FilterProductCategory>
): Promise<ProductQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_PRODUCT_CATEGORY}`, body)
    .then((d: AxiosResponse<ProductQueryResponse>) => d.data)
}

const getProductCategoryById = (id: string | undefined): Promise<BaseResponse<ProductCategory>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_PRODUCT_CATEGORY_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<ProductCategory>>) => d.data)
}

const createProductCategory = (body: ProductCategory): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_PRODUCT_CATEGORY_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateProductCategory = (id: string, body: ProductCategory): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_PRODUCT_CATEGORY_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteProductCategory = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_PRODUCT_CATEGORY_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createProductCategory, deleteProductCategory, getProductCategories,
  getProductCategoryById, updateProductCategory
}
