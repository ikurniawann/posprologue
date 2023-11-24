import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {
  ApproveOrderResponse,
  FilterPoApproval,
  ListPurchaseOrderApprovalResponse,
  PurchaseOrderApprovalResponse,
} from './_models'

const HR_API_URL = '/hr-services'
const APPROVAL_URL = `${HR_API_URL}/approval/user`
const APPROVAL_LIST_URL = `${APPROVAL_URL}/list`
const APPROVE_ORDER_URL = `${APPROVAL_URL}/approve`
const REJECT_ORDER_URL = `${APPROVAL_URL}/reject`

// Approval
const getApprovalPurchaseOrders = (
  body: BaseRequest<FilterPoApproval>
): Promise<ListPurchaseOrderApprovalResponse> => {
  return axios
    .post(APPROVAL_LIST_URL, body)
    .then((d: AxiosResponse<ListPurchaseOrderApprovalResponse>) => d.data)
}

const getApprovalPurchaseOrderById = (id: string): Promise<PurchaseOrderApprovalResponse> => {
  return axios
    .get(`${APPROVAL_URL}/${id}`)
    .then((d: AxiosResponse<PurchaseOrderApprovalResponse>) => d.data)
}

// Approve Order
const approveOrder = (approvalUserId: string): Promise<ApproveOrderResponse> => {
  return axios
    .put(`${APPROVE_ORDER_URL}/${approvalUserId}`)
    .then((d: AxiosResponse<ApproveOrderResponse>) => d.data)
}

const rejectOrder = (approvalUserId: string): Promise<ApproveOrderResponse> => {
  return axios
    .put(`${REJECT_ORDER_URL}/${approvalUserId}`)
    .then((d: AxiosResponse<ApproveOrderResponse>) => d.data)
}

export {getApprovalPurchaseOrders, getApprovalPurchaseOrderById, approveOrder, rejectOrder}
