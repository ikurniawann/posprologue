import {FilterRawMaterialPrice, RawMaterialQueryResponse} from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const PRODUCTL_API_URL = '/product-services'
const RAW_MATERIAL_API_URL = `${PRODUCTL_API_URL}/raw-material`
const GET_RAW_MATERIAL_PRICES = `${RAW_MATERIAL_API_URL}/price/list-has-mapping`
const GET_RAW_MATERIAL_PRICES_V2 = `${RAW_MATERIAL_API_URL}/price/v2/list-has-mapping`
const CREATE_PRODUCT_PRICE = `${PRODUCTL_API_URL}/raw-material/price`

const getRawMaterialPrices = (
  body: BaseRequest<FilterRawMaterialPrice>
): Promise<RawMaterialQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIAL_PRICES, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}

const getRawMaterialPricesV2 = (
  body: BaseRequest<FilterRawMaterialPrice>
): Promise<RawMaterialQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIAL_PRICES_V2, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}

/**
 * Product Price
 */
const createRawMaterialPrice = (body: any): Promise<BaseResponse<any>> => {
  return axios.post(CREATE_PRODUCT_PRICE, body).then((d) => d.data)
}

const updateRawMaterialPrice = (body: any): Promise<BaseResponse<any>> => {
  return axios.put(CREATE_PRODUCT_PRICE, body).then((d) => d.data)
}

export {
  getRawMaterialPrices,
  getRawMaterialPricesV2,
  createRawMaterialPrice,
  updateRawMaterialPrice,
}
