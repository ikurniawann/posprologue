import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { FilterOutletContract, OutletContractDetail, OutletContractResponse } from './_models'

const OUTLET_API_URL = '/outlet-services'
const GET_OUTLET_CONTRACT_LIST = '/outlet/partner-organization-contract/list'
const GET_OUTLET_CONTRACT = '/outlet/partner-organization-contract'
const GET_OUTLET_CONTRACT_BY_ID = '/outlet/partner-organization-contract/detail'
const PARTNERSHIP_CONTRACT = '/outlet/partner-organization-contract'

const getOutletContracts = (
  body: BaseRequest<FilterOutletContract>
): Promise<OutletContractResponse> => {
  return axios
    .post(`${OUTLET_API_URL}${GET_OUTLET_CONTRACT_LIST}`, body)
    .then((d: AxiosResponse<OutletContractResponse>) => d.data)
}

const deleteOutletContract = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${OUTLET_API_URL}${GET_OUTLET_CONTRACT}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const getOutletContractById = (
  id: string | undefined
): Promise<BaseResponse<OutletContractDetail>> => {
  return axios
    .get(`${OUTLET_API_URL}${GET_OUTLET_CONTRACT_BY_ID}/${id}`)
    .then((d: AxiosResponse<BaseResponse<OutletContractDetail>>) => d.data)
}

const createPartnershipContract = (body: any): Promise<BaseResponse<any>> => {
  return axios
    .post(`${OUTLET_API_URL}${PARTNERSHIP_CONTRACT}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updatePartnershipContract = (
  id: string | undefined,
  body: any
): Promise<BaseResponse<any>> => {
  return axios
    .put(`${OUTLET_API_URL}${PARTNERSHIP_CONTRACT}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  createPartnershipContract, deleteOutletContract,
  getOutletContractById,
  getOutletContracts,
  updatePartnershipContract
}

