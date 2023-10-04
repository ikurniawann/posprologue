import axios, {AxiosResponse} from 'axios'
import { EmployeeModel, FilterModel, FilterQueryResponse } from './_models'
import {Response} from '../../../../../_metronic/helpers'

const API_URL = 'https://kong-alaya.wit.id/hr-services'
// const API_URL = process.env.REACT_APP_API_URL2

const GET_EMPLOYEE_URL = `${API_URL}/hr-services/employee/list`

const getEmployees = (filter: FilterModel): Promise<FilterQueryResponse | undefined> => {
  return axios
    .post(`${GET_EMPLOYEE_URL}`, filter, {
      headers: {
        // 'application/json' is the modern content-type for JSON, but some
        // older servers may use 'text/json'.
        // See: http://bit.ly/text-json
        'Content-Type': 'application/x-www-form-urlencoded',
        'token': ''
      }
    })
    .then((response: AxiosResponse<Response<FilterQueryResponse>>) => response.data)
    .then((response: Response<FilterQueryResponse>) => response.data)
}

export {getEmployees}