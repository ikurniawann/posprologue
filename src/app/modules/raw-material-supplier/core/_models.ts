import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterSupplier = {
  set_name?: boolean
  name?: string
  set_address?: boolean
  address?: string
  set_code_supplier?: boolean
  code_supplier?: string
  set_phone_number?: boolean
  phone_number?: string
  set_email?: boolean
  email?: string
}

export type Supplier = {
  guid?: string
  code_supplier?: string
  name?: string
  address?: string
  email?: string
  phone_number?: string
  long?: string
  lat?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type SupplierQueryResponse = BaseResponse<Array<Supplier>>

export const initialFilter: BaseRequest<FilterSupplier> = {
  filter: {
    set_name: false,
    name: '',
    set_address: false,
    address: '',
    set_code_supplier: false,
    code_supplier: '',
    set_phone_number: false,
    phone_number: '',
    set_email: false,
    email: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
