import {FilterProductCollection, ProductCollection, ProductQueryResponse} from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const PRODUCT_API_URL = '/product-services'
const GET_PRODUCT_COLLECTION = '/product/collection'
const GET_PRODUCT_COLLECTION_LIST = `${GET_PRODUCT_COLLECTION}/list`

const getProductCollections = (
  body: BaseRequest<ProductCollection>
): Promise<ProductQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_PRODUCT_COLLECTION_LIST}`, body)
    .then((d: AxiosResponse<ProductQueryResponse>) => d.data)
}

const getProductCollectionById = (
  id: string | undefined
): Promise<BaseResponse<ProductCollection>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_PRODUCT_COLLECTION}/${id}`)
    .then((d: AxiosResponse<BaseResponse<ProductCollection>>) => d.data)
}

const createProductCollection = (body: ProductCollection): Promise<BaseResponse<any>> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_PRODUCT_COLLECTION}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateProductCollection = (
  id: string,
  body: ProductCollection
): Promise<BaseResponse<any>> => {
  return axios
    .put(`${PRODUCT_API_URL}${GET_PRODUCT_COLLECTION}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteProductCollection = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${PRODUCT_API_URL}${GET_PRODUCT_COLLECTION}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  getProductCollections,
  getProductCollectionById,
  createProductCollection,
  updateProductCollection,
  deleteProductCollection,
}
