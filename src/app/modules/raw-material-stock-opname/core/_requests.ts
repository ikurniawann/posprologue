import {FilterRawMaterialStockOpname, RawMaterialStockOpname, RawMaterialQueryResponse, RawMaterialStockOpnameDetail, FilterRawMaterialStockOpnameDetail } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import { FilterRawMaterialStock, RawMaterialStockQueryResponse } from '@/app/modules/raw-material-stock/core/_models'

/**
 * Raw Material Stock Opname
 */
const PRODUCT_API_URL = '/product-services'
const GET_RAW_MATERIAL_STOCK_OPNAME_LIST_URL = `${PRODUCT_API_URL}/raw-material/stock-opname/list`
const GET_RAW_MATERIAL_STOCK_OPNAME_BY_ID_URL = `${PRODUCT_API_URL}/raw-material/stock-opname/detail`
const CREATE_RAW_MATERIAL_STOCK_OPNAME_URL = `${PRODUCT_API_URL}/raw-material/stock-opname`
const UPDATE_RAW_MATERIAL_STOCK_OPNAME_URL = `${PRODUCT_API_URL}/raw-material/stock-opname/update`
const DELETE_RAW_MATERIAL_STOCK_OPNAME_URL = `${PRODUCT_API_URL}/raw-material/stock-opname/delete`
const DELETE_RAW_MATERIAL_STOCK_OPANME_WITH_DETAIL_URL = `${PRODUCT_API_URL}/raw-material/stock-opname/delete-with-details`

/**
 * Raw Material Stock Opname Detail
 */
const CREATE_RAW_MATERIAL_STOCK_OPNAME_DETAIL_URL = `${PRODUCT_API_URL}/raw-material/stock-opname-detail`
const GET_RAW_MATERIAL_STOCK_OPNAME_DETAIL_LIST_URL = `${PRODUCT_API_URL}/raw-material/stock-opname-detail/list`
const UPDATE_RAW_MATERIAL_STOCK_OPNAME_DETAIL_URL = `${PRODUCT_API_URL}/raw-material/stock-opname-detail/update`
const DELETE_RAW_MATERIAL_STOCK_OPNAME_DETAIL_URL = `${PRODUCT_API_URL}/raw-material/stock-opname-detail/delete`

/**
 * Raw Material Stock Opname Region
 */
const getRawMaterialStockOpnameList = (body: BaseRequest<FilterRawMaterialStockOpname>): Promise<RawMaterialQueryResponse> => {
  return axios
    .post(`${GET_RAW_MATERIAL_STOCK_OPNAME_LIST_URL}`, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}

const getRawMaterialStockOpnameById = (id: string | undefined): Promise<BaseResponse<RawMaterialStockOpname>> => {
  return axios
    .get(`${GET_RAW_MATERIAL_STOCK_OPNAME_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<RawMaterialStockOpname>>) => d.data)
}

const createRawMaterialStockOpname = (body: any): Promise<BaseResponse<RawMaterialStockOpname>> => {
  return axios
    .post(CREATE_RAW_MATERIAL_STOCK_OPNAME_URL, body)
    .then((d: AxiosResponse<BaseResponse<RawMaterialStockOpname>>) => d.data)
}

const updateRawMaterialStockOpname = (body: any): Promise<BaseResponse<RawMaterialStockOpname>> => {
  return axios
    .put(`${UPDATE_RAW_MATERIAL_STOCK_OPNAME_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<RawMaterialStockOpname>>) => d.data)
}

const deleteRawMaterialStockOpname = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${DELETE_RAW_MATERIAL_STOCK_OPNAME_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteRawMaterialStockOpnameWithDetail = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${DELETE_RAW_MATERIAL_STOCK_OPANME_WITH_DETAIL_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

/**
 * Raw Material Stock Opname Detail
 */

const getRawMaterialStockOpnameDetailList = (body: BaseRequest<FilterRawMaterialStockOpnameDetail>): Promise<BaseResponse<Array<RawMaterialStockOpnameDetail>>> => {
  return axios
    .post(`${GET_RAW_MATERIAL_STOCK_OPNAME_DETAIL_LIST_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<Array<RawMaterialStockOpnameDetail>>>) => d.data)
}

const createRawMaterialStockOpnameDetail = (body: any): Promise<BaseResponse<RawMaterialStockOpnameDetail>> => {
  return axios
    .post(`${CREATE_RAW_MATERIAL_STOCK_OPNAME_DETAIL_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<RawMaterialStockOpnameDetail>>) => d.data)
}

const updateRawMaterialStockOpnameDetail = (body: any): Promise<BaseResponse<RawMaterialStockOpnameDetail>> => {
  return axios
    .put(`${UPDATE_RAW_MATERIAL_STOCK_OPNAME_DETAIL_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<RawMaterialStockOpnameDetail>>) => d.data)
}

const deleteRawMaterialStockOpnameDetail = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${DELETE_RAW_MATERIAL_STOCK_OPNAME_DETAIL_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

/**
 * Raw Material Has Stock Region
 */

const getRawMaterialHasStockList = (body: BaseRequest<FilterRawMaterialStock>): Promise<RawMaterialStockQueryResponse> => {
  return axios
    .post(`${GET_RAW_MATERIAL_STOCK_OPNAME_LIST_URL}`, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}

export {
  getRawMaterialStockOpnameList,
  getRawMaterialStockOpnameById,
  createRawMaterialStockOpname,
  updateRawMaterialStockOpname,
  deleteRawMaterialStockOpname,
  deleteRawMaterialStockOpnameWithDetail,
  getRawMaterialStockOpnameDetailList,
  createRawMaterialStockOpnameDetail,
  updateRawMaterialStockOpnameDetail,
  deleteRawMaterialStockOpnameDetail,
  getRawMaterialHasStockList
}
