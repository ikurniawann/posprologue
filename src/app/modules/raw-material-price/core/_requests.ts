import {FilterRawMaterialPrice, RawMaterialQueryResponse} from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

const RAW_MATERIAL_API_URL = '/product-services/raw-material'
const GET_RAW_MATERIAL_PRICES = `${RAW_MATERIAL_API_URL}/price/list`

const getRawMaterialPrices = (
  body: BaseRequest<FilterRawMaterialPrice>
): Promise<RawMaterialQueryResponse> => {
  return axios
    .post(GET_RAW_MATERIAL_PRICES, body)
    .then((d: AxiosResponse<RawMaterialQueryResponse>) => d.data)
}

export {getRawMaterialPrices}
