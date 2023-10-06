import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterOutlet = {
  set_name?: boolean
  name?: string
  set_phone_number?: boolean
  phone_number?: string
  set_email?: boolean
  email?: string
  set_brand_id?: boolean
  brand_id?: string
  set_group_id?: boolean
  group_id?: string
  set_region_id?: boolean
  region_id?: string
  set_city_id?: boolean
  city_id?: string
  set_outlet_code?: boolean
  outlet_code?: string
}

export const initialFilterOutlet: BaseRequest<FilterOutlet> = {
  filter: {
    set_name: false,
    name: '',
    set_phone_number: false,
    phone_number: '',
    set_email: false,
    email: '',
    set_brand_id: false,
    brand_id: '',
    set_group_id: false,
    group_id: '',
    set_region_id: false,
    region_id: '',
    set_city_id: false,
    city_id: '',
    set_outlet_code: false,
    outlet_code: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}

export type Outlet = {
  guid?: string
  name?: string
  email?: string
  region?: Region
  brand_id?: string
  group_id?: string
  image_url?: string
  brand_name?: string
  created_at?: Date
  created_by?: string
  group_name?: string
  updated_at?: Date
  updated_by?: string
  url_tiktok?: string
  description?: string
  outlet_code?: string
  url_website?: string
  phone_number?: string
  sub_brand_id?: string
  url_instagram?: string
  outlet_organization?: OutletOrganization
  outlet_configuration?: OutletConfiguration
}

export type Region = {
  area?: string
  address?: string
  city_id?: string
  city_name?: string
  region_id?: string
  region_name?: string
}

export type OutletOrganization = {
  guid?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
  outlet_guid?: string
  outlet_organization_data?: OutletOrganizationData
  outlet_organization_guid?: string
}

export type OutletOrganizationData = {
  guid?: string
  bank_name?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
  bank_account?: string
  organization_name?: string
}

export type OutletConfiguration = {
  guid?: string
  email?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
  tax_amount?: number
  buffer_time?: number
  outlet_guid?: string
  expired_time?: number
  service_amount?: number
  tax_order_number?: number
}

export type OutletResponse = BaseResponse<Array<Outlet>>

// export interface IOutlet {
//   id?: number
//   brand?: string
//   sub_brand?: string
//   area?: string
//   region?: string
//   city?: string
//   outlet_name?: string
// }

// export const IOutletDummyState: IOutlet[] = [
//   {
//     id: 1,
//     brand: 'Brand 1',
//     sub_brand: 'Sub Brand 1',
//     area: 'Area 1',
//     region: 'Region 1',
//     city: 'Bandung',
//     outlet_name: 'Hotel Bandung 1',
//   },
//   {
//     id: 2,
//     brand: 'Brand 2',
//     sub_brand: 'Sub Brand 2',
//     area: 'Area 2',
//     region: 'Region 2',
//     city: 'Jakarta',
//     outlet_name: 'Hotel Jakarta',
//   },
//   {
//     id: 3,
//     brand: 'Brand 1',
//     sub_brand: 'Sub Brand 1',
//     area: 'Area 1',
//     region: 'Region 1',
//     city: 'Bandung',
//     outlet_name: 'Hotel Bandung 2',
//   },
//   {
//     id: 4,
//     brand: 'Brand 3',
//     sub_brand: 'Sub Brand 3',
//     area: 'Area 3',
//     region: 'Region 3',
//     city: 'Bogor',
//     outlet_name: 'Hotel Bogor 1',
//   },
//   {
//     id: 5,
//     brand: 'Brand 3',
//     sub_brand: 'Sub Brand 3',
//     area: 'Area 3',
//     region: 'Region 3',
//     city: 'Bogor',
//     outlet_name: 'Hotel Bogor 2',
//   },
// ]
