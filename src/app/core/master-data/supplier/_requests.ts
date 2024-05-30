import {FilterSupplier, SupplierResponse} from '@/app/modules/outlet/core/_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

const SUPPLIER_URL = '/product-services/production-raw-material/supplier'
const SUPPLIER_LIST_URL = `${SUPPLIER_URL}/list`

const getSupplierDropdown = (body: BaseRequest<FilterSupplier>): Promise<SupplierResponse> => {
  return axios
    .post(`${SUPPLIER_LIST_URL}`, body)
    .then((d: AxiosResponse<SupplierResponse>) => d.data)
}

export {getSupplierDropdown}
