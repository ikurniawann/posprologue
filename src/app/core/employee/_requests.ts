import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { EmployeeQueryResponse, FilterEmployee } from '@/app/modules/human-resources/employee/core/_models'

const HR_API_URL = '/hr-services'
const GET_EMPLOYEE = '/employee/list'

const getEmployeeDropdown = (
  body: BaseRequest<FilterEmployee>
): Promise<EmployeeQueryResponse> => {
  return axios
    .post(`${HR_API_URL}${GET_EMPLOYEE}`, body)
    .then((d: AxiosResponse<EmployeeQueryResponse>) => d.data)
}

export {getEmployeeDropdown}