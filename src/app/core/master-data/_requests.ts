import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { FilterMasterData, MasterDataResponse } from './_models'

const OUTLET_API_URL = '/outlet-services'
const GET_MASTER_DATA_LIST = '/masterdata-value/list'

const getMasterDataDropdown = (
  body: BaseRequest<FilterMasterData>
): Promise<MasterDataResponse> => {
  return axios
    .post(`${OUTLET_API_URL}${GET_MASTER_DATA_LIST}`, body)
    .then((d: AxiosResponse<MasterDataResponse>) => d.data)
}

export {getMasterDataDropdown}