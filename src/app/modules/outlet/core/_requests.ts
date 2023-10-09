import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { FilterOutlet, Outlet, OutletResponse } from './_models'

const OUTLET_API_URL = '/outlet-services'
const GET_OUTLET_LIST = '/outlet/list'
const GET_OUTLET_BY_ID_URL = '/outlet'

const getOutlets = (body: BaseRequest<FilterOutlet>): Promise<OutletResponse> => {
  return axios
    .post(`${OUTLET_API_URL}${GET_OUTLET_LIST}`, body)
    .then((d: AxiosResponse<OutletResponse>) => d.data)
}

const getOutletById = (id: string | undefined): Promise<BaseResponse<Outlet>> => {
  return axios
    .get(`${OUTLET_API_URL}${GET_OUTLET_BY_ID_URL}/${id}`)
    .then((d: AxiosResponse<BaseResponse<Outlet>>) => d.data)
}

export { getOutletById, getOutlets }

