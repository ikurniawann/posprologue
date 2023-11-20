import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {
  CreatePurchaseOrderResponse,
  DetailPurchaseOrderResponse,
  FilterPoSupplier,
  ListPurchaseOrderResponse,
  PoSupplierListResponse,
} from './_models'

const SUPPLIER_URL = '/product-services/production-raw-material/supplier'
const SUPPLIER_LIST_URL = `${SUPPLIER_URL}/list`
const PURCHASE_ORDER_URL = '/product-services/production-raw-material/purchase-order'
const PURCHASE_ORDER_BY_ID_URL = `${PURCHASE_ORDER_URL}/detail`
const PURCHASE_ORDER_LIST_URL = `${PURCHASE_ORDER_URL}/list`
const PURCHASE_ORDER_DETAIL_URL = '/product-services/production-raw-material/purchase-order-detail'
const HR_API_URL = '/hr-services'
const CREATE_APPROVAL_LOG = `${HR_API_URL}/approval/user`

// Supplier
const getSuppliers = (body: BaseRequest<FilterPoSupplier>): Promise<PoSupplierListResponse> => {
  return axios
    .post(`${SUPPLIER_LIST_URL}`, body)
    .then((d: AxiosResponse<PoSupplierListResponse>) => d.data)
}

// Purchase Order
const createPurchaseOrder = (body: any): Promise<CreatePurchaseOrderResponse> => {
  return axios
    .post(PURCHASE_ORDER_URL, body)
    .then((d: AxiosResponse<CreatePurchaseOrderResponse>) => d.data)
}

const updatePurchaseOrder = (id: string, body: any): Promise<CreatePurchaseOrderResponse> => {
  return axios
    .put(`${PURCHASE_ORDER_URL}/${id}`, body)
    .then((d: AxiosResponse<CreatePurchaseOrderResponse>) => d.data)
}

const getPurchaseOrders = (body: any): Promise<ListPurchaseOrderResponse> => {
  return axios
    .post(PURCHASE_ORDER_LIST_URL, body)
    .then((d: AxiosResponse<ListPurchaseOrderResponse>) => d.data)
}

const getPurchaseOrderById = (id: string): Promise<DetailPurchaseOrderResponse> => {
  return axios
    .get(`${PURCHASE_ORDER_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<DetailPurchaseOrderResponse>) => d.data)
}

const deletePurchaseOrder = (id: string): Promise<CreatePurchaseOrderResponse> => {
  return axios
    .delete(`${PURCHASE_ORDER_URL}/${id}`)
    .then((d: AxiosResponse<CreatePurchaseOrderResponse>) => d.data)
}

// Purchase Order Detail
const updateDeletePurchaseOrderDetail = (body: any): Promise<CreatePurchaseOrderResponse> => {
  return axios
    .put(PURCHASE_ORDER_DETAIL_URL, body)
    .then((d: AxiosResponse<CreatePurchaseOrderResponse>) => d.data)
}

const createPurchaseOrderDetail = (body: any): Promise<CreatePurchaseOrderResponse> => {
  return axios
    .post(PURCHASE_ORDER_DETAIL_URL, body)
    .then((d: AxiosResponse<CreatePurchaseOrderResponse>) => d.data)
}

// Approval Log
const createApprovalLog = (body: any): Promise<CreatePurchaseOrderResponse> => {
  return axios
    .post(CREATE_APPROVAL_LOG, body)
    .then((d: AxiosResponse<CreatePurchaseOrderResponse>) => d.data)
}

export {
  getSuppliers,
  createPurchaseOrder,
  updatePurchaseOrder,
  getPurchaseOrders,
  getPurchaseOrderById,
  updateDeletePurchaseOrderDetail,
  createPurchaseOrderDetail,
  deletePurchaseOrder,
  createApprovalLog,
}
