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
  InHouseProcessDetailResponse,
  InHouseProcessListResponse,
  InHouseProcessResponse,
  InHouseReponse,
  RawMaterialBomResponse,
  RawMaterialQueryResponse,
  SummaryResponse,
  SupplierResponse,
} from './_models'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const RAW_MATERIAL_SERVICE = '/raw-material-services'
const PRODUCTION_IN_HOUSE_RM = `${RAW_MATERIAL_SERVICE}/production/raw-material/in-house`
const RAW_MATERIAL_IN_HOUSE_BOM = `${PRODUCTION_IN_HOUSE_RM}/bom`
const RAW_MATERIAL_IN_HOUSE_OVERHEAD = `${PRODUCTION_IN_HOUSE_RM}/overhead`
const PRODUCTION_IN_HOUSE_RM_DETAIL = `${PRODUCTION_IN_HOUSE_RM}/detail`
const PRODUCTION_IN_HOUSE_RM_PROCESS = `${PRODUCTION_IN_HOUSE_RM}/process`
const PRODUCTION_IN_HOUSE_RM_PROCESS_LIST = `${PRODUCTION_IN_HOUSE_RM_PROCESS}/list`
const PRODUCTION_IN_HOUSE_RM_PROCESS_ADD = `${PRODUCTION_IN_HOUSE_RM_PROCESS}/new`
const PRODUCTION_IN_HOUSE_SUMMARY_IN_PROCESS = `${PRODUCTION_IN_HOUSE_RM}/summary-in-process`
const PRODUCTION_IN_HOUSE_SUMMARY_PARTIAL = `${PRODUCTION_IN_HOUSE_RM}/summary-partial`
const PRODUCTION_IN_HOUSE_SUMMARY_FINISHED = `${PRODUCTION_IN_HOUSE_RM}/summary-finished`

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

export const getInHouseProcess = (id: string): Promise<InHouseProcessDetailResponse> => {
  return axios
    .get(`${PRODUCTION_IN_HOUSE_RM_PROCESS}/${id}`)
    .then((d: AxiosResponse<InHouseProcessDetailResponse>) => d.data)
}

export const updateInHouseProcess = (id: string, body: any): Promise<any> => {
  return axios
    .put(`${PRODUCTION_IN_HOUSE_RM_PROCESS}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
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

// Summary process

export const summaryInProcess = (
  body: FilterProductionRawMaterialInHouseProcess
): Promise<SummaryResponse> => {
  return axios
    .post(PRODUCTION_IN_HOUSE_SUMMARY_IN_PROCESS, body)
    .then((d: AxiosResponse<SummaryResponse>) => d.data)
}

export const summaryPartial = (
  body: FilterProductionRawMaterialInHouseProcess
): Promise<SummaryResponse> => {
  return axios
    .post(PRODUCTION_IN_HOUSE_SUMMARY_PARTIAL, body)
    .then((d: AxiosResponse<SummaryResponse>) => d.data)
}

export const summaryFinished = (
  body: FilterProductionRawMaterialInHouseProcess
): Promise<SummaryResponse> => {
  return axios
    .post(PRODUCTION_IN_HOUSE_SUMMARY_FINISHED, body)
    .then((d: AxiosResponse<SummaryResponse>) => d.data)
}

// Raw Material BOM

export const getRawMaterialBom = (id: string): Promise<RawMaterialBomResponse> => {
  return axios
    .get(`${RAW_MATERIAL_IN_HOUSE_BOM}/${id}`)
    .then((d: AxiosResponse<RawMaterialBomResponse>) => d.data)
}

export const insertRawMaterialBom = (body: any): Promise<any> => {
  return axios
    .post(`${RAW_MATERIAL_IN_HOUSE_BOM}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export const insertOverheads = (body: any): Promise<any> => {
  return axios
    .post(`${RAW_MATERIAL_IN_HOUSE_OVERHEAD}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}
