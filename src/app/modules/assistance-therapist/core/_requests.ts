import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { FilterOutletContract, OutletContractDetail, OutletContractResponse } from './_models'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const OUTLET_API_URL = '/outlet-services'
const GET_OUTLET_CONTRACT_LIST = '/outlet/partner-organization-contract/list'
const GET_OUTLET_CONTRACT = '/outlet/partner-organization-contract'
const GET_OUTLET_CONTRACT_BY_ID = '/outlet/partner-organization-contract/detail'

const getOutletContracts = (body: BaseRequest<FilterOutletContract>): Promise<OutletContractResponse> => {
  return axios
    .post(`${OUTLET_API_URL}${GET_OUTLET_CONTRACT_LIST}`, body)
    .then((d: AxiosResponse<OutletContractResponse>) => d.data)
}

const deleteOutletContract = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${OUTLET_API_URL}${GET_OUTLET_CONTRACT}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const getOutletContractById = (id: string | undefined): Promise<BaseResponse<OutletContractDetail>> => {
  return axios
    .get(`${OUTLET_API_URL}${GET_OUTLET_CONTRACT_BY_ID}/${id}`)
    .then((d: AxiosResponse<BaseResponse<OutletContractDetail>>) => d.data)
}

export {
  getOutletContracts, deleteOutletContract, getOutletContractById
}
