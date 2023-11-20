import {FilterRawMaterialStock, RawMaterialStock, RawMaterialStockQueryResponse} from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const PRODUCT_API_URL = '/product-services'
const GET_RAW_MATERIAL_STOCK_URL = `${PRODUCT_API_URL}/raw-material/log-stock/list-has-mapping`
const GET_RAW_MATERIAL_STOCK_BY_ID_URL = `${PRODUCT_API_URL}/raw-material/log-stock`

/**
 * RawMaterialStock Region
 */
const getRawMaterialStocks = (body: BaseRequest<FilterRawMaterialStock>): Promise<RawMaterialStockQueryResponse> => {
  return axios
    .post(`${GET_RAW_MATERIAL_STOCK_URL}`, body)
    .then((d: AxiosResponse<RawMaterialStockQueryResponse>) => d.data)
}

const getRawMaterialStockById = (id: string | undefined): Promise<BaseResponse<RawMaterialStock>> => {
  return axios
    .get(`${GET_RAW_MATERIAL_STOCK_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<RawMaterialStock>>) => d.data)
}

const createRawMaterialStock = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(GET_RAW_MATERIAL_STOCK_BY_ID_URL, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateRawMaterialStock = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${GET_RAW_MATERIAL_STOCK_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteRawMaterialStock = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${GET_RAW_MATERIAL_STOCK_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  getRawMaterialStocks,
  getRawMaterialStockById,
  createRawMaterialStock,
  updateRawMaterialStock,
  deleteRawMaterialStock,
}
