import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import { FilterContractEmployee, ContractEmployeeQueryResponse, ContractEmployee } from './_models'

const HR_API_URL = '/hr-services'
const GET_CONTRACT_EMPLOYEE = '/employee-contract/list'
const GET_CONTRACT_EMPLOYEE_BY_ID_URL = '/employee-contract'

const getContractEmployees = (
  body: BaseRequest<FilterContractEmployee>
): Promise<ContractEmployeeQueryResponse> => {
  return axios
    .post(`${HR_API_URL}${GET_CONTRACT_EMPLOYEE}`, body)
    .then((d: AxiosResponse<ContractEmployeeQueryResponse>) => d.data)
}

const getContractEmployeeById = (id: string | undefined): Promise<BaseResponse<ContractEmployee>> => {
  return axios
    .get(`${HR_API_URL}${GET_CONTRACT_EMPLOYEE_BY_ID_URL}/detail/${id}`)
    .then((d: AxiosResponse<BaseResponse<ContractEmployee>>) => d.data)
}

const createContractEmployee = (body: ContractEmployee): Promise<BaseResponse<any>> => {
  return axios
    .post(`${HR_API_URL}${GET_CONTRACT_EMPLOYEE_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateContractEmployee = (id: string, body: ContractEmployee): Promise<BaseResponse<any>> => {
  return axios
    .put(`${HR_API_URL}${GET_CONTRACT_EMPLOYEE_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteContractEmployee = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${HR_API_URL}${GET_CONTRACT_EMPLOYEE_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {getContractEmployees, getContractEmployeeById, createContractEmployee, updateContractEmployee, deleteContractEmployee}