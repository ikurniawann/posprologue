import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { CoaResponse, FilterCOA } from './_model'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_ACCOUNTING = '/coa-brand/list'

const getCoaDropdown = (
  body: BaseRequest<FilterCOA>
): Promise<CoaResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_ACCOUNTING}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<CoaResponse>) => d.data)
}

export {getCoaDropdown}