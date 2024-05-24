import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {
  EmployeeQueryResponse,
  FilterEmployee,
  FilterRawMaterial,
  FilterSupplier,
  InHouseReponse,
  RawMaterialQueryResponse,
  SupplierResponse,
} from './_models'

const RAW_MATERIAL_SERVICE = '/raw-material-services'
const PRODUCTION_IN_HOUSE_RM_DETAIL = '/production/raw-material/in-house/detail'

const SUPPLIER_URL = '/product-services/production-raw-material/supplier'
const SUPPLIER_LIST_URL = `${SUPPLIER_URL}/list`

const HR_API_URL = '/hr-services'
const GET_EMPLOYEE = '/employee/list'

const RAW_MATERIAL_API_URL = '/product-services/raw-material'
const GET_RAW_MATERIALS = `${RAW_MATERIAL_API_URL}/list`

export const getInHouseDetail = (id: string): Promise<InHouseReponse> => {
  return axios
    .get(`${RAW_MATERIAL_SERVICE}${PRODUCTION_IN_HOUSE_RM_DETAIL}/${id}`)
    .then((d: AxiosResponse<InHouseReponse>) => d.data)
}

export const getSuppliers = (body: BaseRequest<FilterSupplier>): Promise<SupplierResponse> => {
  return axios
    .post(`${SUPPLIER_LIST_URL}`, body)
    .then((d: AxiosResponse<SupplierResponse>) => d.data)
}

export const getEmployees = (body: BaseRequest<FilterEmployee>): Promise<EmployeeQueryResponse> => {
  return axios
    .post(`${HR_API_URL}${GET_EMPLOYEE}`, body)
    .then((d: AxiosResponse<EmployeeQueryResponse>) => d.data)
}

export const getRawMaterials = (
  body: BaseRequest<FilterRawMaterial>
): Promise<RawMaterialQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIALS, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}
