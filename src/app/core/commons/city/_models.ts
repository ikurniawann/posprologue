import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export type FilterCity = {
  set_provinsi_id?: boolean
  provinsi_id?: string
  set_city_id?: boolean
  city_id?: string
  set_name?: boolean
  name?: string
}

export const initialFilterCity: BaseRequest<FilterCity> = {
  filter: {
    set_provinsi_id: false,
    provinsi_id: '',
    set_city_id: false,
    city_id: '',
    set_name: false,
    name: '',
  },
  limit: 1000,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}

export type City = {
  name?: string
  city_id?: string
}

export type CityResponse = BaseResponse<Array<City>>
