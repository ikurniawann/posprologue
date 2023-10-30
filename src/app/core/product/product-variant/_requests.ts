import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { FilterProductVariant, ProductVariantResponse } from './_models'

const PRODUCT_API_URL = '/product-services'
const GET_PRODUCT_VARIANT = '/product/variant/list'

const getProductVariantDropdown = (
  body: BaseRequest<FilterProductVariant>
): Promise<ProductVariantResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_PRODUCT_VARIANT}`, body)
    .then((d: AxiosResponse<ProductVariantResponse>) => d.data)
}

export {getProductVariantDropdown}