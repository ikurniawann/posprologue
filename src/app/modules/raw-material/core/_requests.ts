import {
  FilterRawMaterial,
  FilterRawMaterialUnit,
  RawMaterial,
  RawMaterialQueryResponse,
  RawMaterialUnit,
  RawMaterialUnitQueryResponse,
} from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const RAW_MATERIAL_API_URL = '/product-services/raw-material'
const GET_RAW_MATERIALS = `${RAW_MATERIAL_API_URL}/list`
const GET_RAW_MATERIALS_V2 = `${RAW_MATERIAL_API_URL}/v2/list`
const GET_RAW_MATERIALS_UNITS = `${RAW_MATERIAL_API_URL}/unit/list`

const getRawMaterials = (
  body: BaseRequest<FilterRawMaterial>
): Promise<RawMaterialQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIALS, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}

const getActivePriceRawMaterials = (
  body: BaseRequest<FilterRawMaterial>
): Promise<RawMaterialQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIALS_V2, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}

const getRawMaterialById = (id: string | undefined): Promise<BaseResponse<RawMaterial>> => {
  return axios
    .get(`${RAW_MATERIAL_API_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<RawMaterial>>) => d.data)
}

const createRawMaterial = (body: RawMaterial): Promise<BaseResponse<any>> => {
  return axios
    .post(`${RAW_MATERIAL_API_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateRawMaterial = (id: string, body: RawMaterial): Promise<BaseResponse<any>> => {
  return axios
    .put(`${RAW_MATERIAL_API_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteRawMaterial = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${RAW_MATERIAL_API_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const getRawMaterialUnits = (
  body: BaseRequest<FilterRawMaterialUnit>
): Promise<RawMaterialUnitQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIALS_UNITS, body)
    .then((d: AxiosResponse<RawMaterialUnitQueryResponse>) => d.data)
}

const getRawMaterialUnitById = (id: string | undefined): Promise<BaseResponse<RawMaterialUnit>> => {
  return axios
    .get(`${RAW_MATERIAL_API_URL}/unit/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<RawMaterialUnit>>) => d.data)
}

const createRawMaterialUnit = (body: RawMaterialUnit): Promise<BaseResponse<any>> => {
  return axios
    .post(`${RAW_MATERIAL_API_URL}/unit`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  getRawMaterials,
  getActivePriceRawMaterials,
  getRawMaterialById,
  createRawMaterial,
  updateRawMaterial,
  deleteRawMaterial,
  getRawMaterialUnits,
  getRawMaterialUnitById,
  createRawMaterialUnit,
}
