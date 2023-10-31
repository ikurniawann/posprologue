import {FilterProduct, Product, ProductQueryResponse, VariantType} from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const PRODUCT_API_URL = '/product-services'
const GET_PRODUCT_URL = `${PRODUCT_API_URL}/product/pos/list`

/**
 * Product Region
 */
const getProducts = (body: BaseRequest<FilterProduct>): Promise<ProductQueryResponse> => {
  return axios
    .post(`${GET_PRODUCT_URL}`, body)
    .then((d: AxiosResponse<ProductQueryResponse>) => d.data)
}

export {
  getProducts,
}
