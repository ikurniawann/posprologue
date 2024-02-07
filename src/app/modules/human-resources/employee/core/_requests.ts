import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { FilterEmployee, EmployeeQueryResponse, Employee } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

const HR_API_URL = '/hr-services'
const GET_EMPLOYEE = '/employee/list'
const GET_EMPLOYEE_BY_ID_URL = '/employee'
const GET_EMPLOYEE_EXPORT_URL = '/excel/export'+GET_EMPLOYEE_BY_ID_URL

const getEmployees = (
  body: BaseRequest<FilterEmployee>
): Promise<EmployeeQueryResponse> => {
  return axios
    .post(`${HR_API_URL}${GET_EMPLOYEE}`, body)
    .then((d: AxiosResponse<EmployeeQueryResponse>) => d.data)
}

const getEmployeeById = (id: string | undefined): Promise<BaseResponse<Employee>> => {
  return axios
    .get(`${HR_API_URL}${GET_EMPLOYEE_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<Employee>>) => d.data)
}

const createEmployee = (body: Employee): Promise<BaseResponse<any>> => {
  return axios
    .post(`${HR_API_URL}${GET_EMPLOYEE_BY_ID_URL}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateEmployee = (id: string, body: Employee): Promise<BaseResponse<any>> => {
  return axios
    .put(`${HR_API_URL}${GET_EMPLOYEE_BY_ID_URL}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const deleteEmployee = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${HR_API_URL}${GET_EMPLOYEE_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const exportEmployee = (body: any): Promise<any> => {
  return axios
    .post(`${HR_API_URL}${GET_EMPLOYEE_EXPORT_URL}`, body, {
			responseType: 'blob',
		  })
    .then((d: AxiosResponse<any>) => d)
}

export {getEmployees, createEmployee, getEmployeeById, updateEmployee, deleteEmployee, exportEmployee}