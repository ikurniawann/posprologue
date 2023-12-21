import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  ApproveOrderResponse,
  FilterRawMaterialPriceHasMapping,
  FilterStoreRequestApproval,
  ListStoreRequestApprovalResponse,
  RawMaterialPriceHasMappingQueryResponse,
  StoreRequestApprovalResponse,
} from './_models'

const HR_API_URL = '/hr-services'
const APPROVAL_URL = `${HR_API_URL}/approval/user`
const APPROVAL_LIST_URL = `${APPROVAL_URL}/list`
const APPROVE_STORE_REQUEST_URL = `${APPROVAL_URL}/approve`
const REJECT_STORE_REQUEST_URL = `${APPROVAL_URL}/reject`
const PRODUCT_API_URL = '/product-services'
const GET_RAW_MATERIAL_PRICE_HAS_MAPPING_LIST = '/raw-material/price/list-has-mapping'

const getRawMaterialPriceHasMapping = (
  body: BaseRequest<FilterRawMaterialPriceHasMapping>
): Promise<RawMaterialPriceHasMappingQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_RAW_MATERIAL_PRICE_HAS_MAPPING_LIST}`, body)
    .then((d: AxiosResponse<RawMaterialPriceHasMappingQueryResponse>) => d.data)
}

// Approval
const getApprovalStoreRequests = (
  body: BaseRequest<FilterStoreRequestApproval>
): Promise<ListStoreRequestApprovalResponse> => {
  return axios
    .post(APPROVAL_LIST_URL, body)
    .then((d: AxiosResponse<ListStoreRequestApprovalResponse>) => d.data)
}

const getApprovalStoreRequestById = (
  id: string | undefined
): Promise<StoreRequestApprovalResponse> => {
  return axios
    .get(`${APPROVAL_URL}/${id}`)
    .then((d: AxiosResponse<StoreRequestApprovalResponse>) => d.data)
}

// Approve Order
const approveStoreRequest = (approvalUserId: string): Promise<ApproveOrderResponse> => {
  return axios
    .put(`${APPROVE_STORE_REQUEST_URL}/${approvalUserId}`)
    .then((d: AxiosResponse<ApproveOrderResponse>) => d.data)
}

const rejectStoreRequest = (approvalUserId: string): Promise<ApproveOrderResponse> => {
  return axios
    .put(`${REJECT_STORE_REQUEST_URL}/${approvalUserId}`)
    .then((d: AxiosResponse<ApproveOrderResponse>) => d.data)
}

export {
  approveStoreRequest,
  getApprovalStoreRequestById,
  getApprovalStoreRequests,
  getRawMaterialPriceHasMapping,
  rejectStoreRequest
}

