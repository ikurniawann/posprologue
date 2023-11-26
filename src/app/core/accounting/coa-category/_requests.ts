import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { CoaCategoryResponse, FilterCOACategory } from './_model'

const ACCOUNTING_API_URL = '/accounting-services'
const GET_ACCOUNTING = '/coa-category/list'

const getCoaCategoryDropdown = (
  body: BaseRequest<FilterCOACategory>
): Promise<CoaCategoryResponse> => {
  return axios
    .post(`${ACCOUNTING_API_URL}${GET_ACCOUNTING}`, body, {
      headers: {
        'is-all-language': '1',
      },
    })
    .then((d: AxiosResponse<CoaCategoryResponse>) => d.data)
}

export {getCoaCategoryDropdown}