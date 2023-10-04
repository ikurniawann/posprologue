import {FilterProduct, Product, ProductQueryResponse} from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const PRODUCT_API_URL = '/product-services'
const GET_PRODUCT_URL = '/product/list'
const GET_PRODUCT_BY_ID_URL = '/product'

const getProducts = (body: BaseRequest<FilterProduct>): Promise<ProductQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_PRODUCT_URL}`, body)
    .then((d: AxiosResponse<ProductQueryResponse>) => d.data)
}

const getProductById = (id: string | undefined): Promise<BaseResponse<Product>> => {
  return axios
    .get(`${PRODUCT_API_URL}${GET_PRODUCT_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<Product>>) => d.data)
}

export {getProducts, getProductById}
