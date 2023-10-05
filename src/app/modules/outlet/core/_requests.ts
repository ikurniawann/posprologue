import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { FilterOutlet, OutletResponse } from './_models'

const OUTLET_API_URL = '/outlet-services'
const GET_OUTLET_LIST = '/outlet/list'

const getOutlets = (body: BaseRequest<FilterOutlet>): Promise<OutletResponse> => {
  return axios
    .post(`${OUTLET_API_URL}${GET_OUTLET_LIST}`, body)
    .then((d: AxiosResponse<OutletResponse>) => d.data)
}

export { getOutlets }

