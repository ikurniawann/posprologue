import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { FilterOutlet, OutletResponse } from '@/app/modules/outlet/core/_models'

const OUTLET_API_URL = '/outlet-services'
const GET_OUTLET_LIST = '/outlet/list'

const getOutletDropdown = (
  body: BaseRequest<FilterOutlet>
): Promise<OutletResponse> => {
  return axios
    .post(`${OUTLET_API_URL}${GET_OUTLET_LIST}`, body)
    .then((d: AxiosResponse<OutletResponse>) => d.data)
}

export {getOutletDropdown}