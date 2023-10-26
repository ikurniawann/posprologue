import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {
  FilterRawMaterialCategory,
  RawMaterialCategory,
  RawMaterialCategoryQueryResponse,
} from './_models'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const RAW_MATERIAL_CATEGORY_API_URL = '/product-services/raw-material/category'
const GET_RAW_MATERIAL_CATEGORIES = `${RAW_MATERIAL_CATEGORY_API_URL}/list`

const getRawMaterialCategories = (
  body: BaseRequest<FilterRawMaterialCategory>
): Promise<RawMaterialCategoryQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIAL_CATEGORIES, body)
    .then((d: AxiosResponse<RawMaterialCategoryQueryResponse>) => d.data)
}

const getRawMaterialCategoryById = (
  id: string | undefined
): Promise<BaseResponse<RawMaterialCategory>> => {
  return axios
    .get(`${RAW_MATERIAL_CATEGORY_API_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<RawMaterialCategory>>) => d.data)
}

const createRawMaterialCategory = (body: RawMaterialCategory): Promise<BaseResponse<any>> => {
  return axios
    .post(`${RAW_MATERIAL_CATEGORY_API_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateRawMaterialCategory = (
  id: string,
  body: RawMaterialCategory
): Promise<BaseResponse<any>> => {
  return axios
    .put(`${RAW_MATERIAL_CATEGORY_API_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteRawMaterialCategory = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${RAW_MATERIAL_CATEGORY_API_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  getRawMaterialCategories,
  getRawMaterialCategoryById,
  createRawMaterialCategory,
  updateRawMaterialCategory,
  deleteRawMaterialCategory,
}
