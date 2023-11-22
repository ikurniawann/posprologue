import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {
  FilterReceivePo,
  ListReceivePurchaseOrderResponse,
  ReceivePurchaseOrderDetailResponse,
  ReceivePurchaseOrderResponse,
} from './_models'

const PRODUCT_URL = '/product-services'
const RECEIVE_PO_URL = `${PRODUCT_URL}/production-raw-material/po-receive`
const RECEIVE_PO_LIST_URL = `${RECEIVE_PO_URL}/list`
const RECEIVE_PO_DETAIL_URL = `${RECEIVE_PO_URL}/detail`

const getReceivePo = (
  body: BaseRequest<FilterReceivePo>
): Promise<ListReceivePurchaseOrderResponse> => {
  return axios
    .post(RECEIVE_PO_LIST_URL, body)
    .then((d: AxiosResponse<ListReceivePurchaseOrderResponse>) => d.data)
}

const createReceivePo = (body: any): Promise<ReceivePurchaseOrderResponse> => {
  return axios
    .post(RECEIVE_PO_URL, body)
    .then((d: AxiosResponse<ReceivePurchaseOrderResponse>) => d.data)
}

const getReceivePoById = (id: string): Promise<ReceivePurchaseOrderDetailResponse> => {
  return axios
    .get(`${RECEIVE_PO_DETAIL_URL}/${id}`)
    .then((d: AxiosResponse<ReceivePurchaseOrderDetailResponse>) => d.data)
}

export {getReceivePo, createReceivePo, getReceivePoById}
