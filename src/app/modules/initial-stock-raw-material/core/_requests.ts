import {FilterInitialStockRawMaterial, RawMaterialQueryResponse} from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const PRODUCTL_API_URL = '/product-services'
const RAW_MATERIAL_API_URL = `${PRODUCTL_API_URL}/raw-material`
const GET_RAW_MATERIAL_PRICES = `${RAW_MATERIAL_API_URL}/price/list-has-mapping`
const CREATE_INITIAL_STOCK_RAW_MATERIAL = `${PRODUCTL_API_URL}/raw-material/log-stock`

const getInitialStockRawMaterials = (
  body: BaseRequest<FilterInitialStockRawMaterial>
): Promise<RawMaterialQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIAL_PRICES, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}

/**
 * Product Price
 */
const createInitialStockRawMaterial = (body: any): Promise<BaseResponse<any>> => {
  return axios.post(CREATE_INITIAL_STOCK_RAW_MATERIAL, body).then((d) => d.data)
}

const updateInitialStockRawMaterial = (body: any): Promise<BaseResponse<any>> => {
  return axios.put(CREATE_INITIAL_STOCK_RAW_MATERIAL, body).then((d) => d.data)
}

export {getInitialStockRawMaterials, createInitialStockRawMaterial, updateInitialStockRawMaterial}
