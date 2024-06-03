import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {
  EmployeeQueryResponse,
  FilterEmployee,
  FilterProductionRawMaterialInHouseProcess,
  FilterRawMaterial,
  FilterSupplier,
  InHouseProcessAddRequest,
  InHouseProcessListResponse,
  InHouseReponse,
  RawMaterialQueryResponse,
  SupplierResponse,
} from './_models'

const RAW_MATERIAL_SERVICE = '/raw-material-services'
const PRODUCTION_IN_HOUSE_RM = `${RAW_MATERIAL_SERVICE}/production/raw-material/in-house`
const PRODUCTION_IN_HOUSE_RM_DETAIL = `${PRODUCTION_IN_HOUSE_RM}/detail`
const PRODUCTION_IN_HOUSE_RM_PROCESS = `${PRODUCTION_IN_HOUSE_RM}/process`
const PRODUCTION_IN_HOUSE_RM_PROCESS_LIST = `${PRODUCTION_IN_HOUSE_RM_PROCESS}/list`
const PRODUCTION_IN_HOUSE_RM_PROCESS_ADD = `${PRODUCTION_IN_HOUSE_RM_PROCESS}/new`

const SUPPLIER_URL = '/product-services/production-raw-material/supplier'
const SUPPLIER_LIST_URL = `${SUPPLIER_URL}/list`

const HR_API_URL = '/hr-services'
const GET_EMPLOYEE = '/employee/list'

const RAW_MATERIAL_API_URL = '/product-services/raw-material'
const GET_RAW_MATERIALS = `${RAW_MATERIAL_API_URL}/list`

export const getInHouseDetail = (id: string): Promise<InHouseReponse> => {
  return axios
    .get(`${PRODUCTION_IN_HOUSE_RM_DETAIL}/${id}`)
    .then((d: AxiosResponse<InHouseReponse>) => d.data)
}

export const postInHouseProcess = (
  body: InHouseProcessAddRequest
): Promise<InHouseProcessAddRequest> => {
  return axios
    .post(PRODUCTION_IN_HOUSE_RM_PROCESS_ADD, body)
    .then((d: AxiosResponse<InHouseProcessAddRequest>) => d.data)
}

export const getInHouseProcessList = (
  body: BaseRequest<FilterProductionRawMaterialInHouseProcess>
): Promise<InHouseProcessListResponse> => {
  return axios
    .post(PRODUCTION_IN_HOUSE_RM_PROCESS_LIST, body)
    .then((d: AxiosResponse<InHouseProcessListResponse>) => d.data)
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
