import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { FilterProductCategory, ProductQueryResponse } from '@/app/modules/product-category/core/_models'


const PRODUCT_API_URL = '/product-services'
const GET_PRODUCT_CATEGORY = '/product/category/list'

const getProductCategoryDropdown = (
  body: BaseRequest<FilterProductCategory>
): Promise<ProductQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_PRODUCT_CATEGORY}`, body)
    .then((d: AxiosResponse<ProductQueryResponse>) => d.data)
}

export {getProductCategoryDropdown}