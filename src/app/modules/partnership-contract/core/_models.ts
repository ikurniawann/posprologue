import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { PartnerOrganization } from '../../outlet/core/_models'

export type FilterOutletContract = {
  set_outlet_guid?: boolean
  outlet_guid?: string
  set_partner_organization_guid?: boolean
  partner_organization_guid?: string
  set_status?: boolean
  status?: string[]
  set_date?: boolean
  start_date?: string | null
  end_date?: string | null
  set_expiring_in_month?: boolean
  expiring_in_month?: number
}

export const initialFilterOutletContract: BaseRequest<FilterOutletContract> = {
  filter: {
    set_outlet_guid: false,
    outlet_guid: '',
    set_partner_organization_guid: false,
    partner_organization_guid: '',
    set_status: false,
    status: [],
    set_date: false,
    start_date: null,
    end_date: null,
    set_expiring_in_month: false,
    expiring_in_month: 2,
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export const initialFilterOutletExpiringContract: BaseRequest<FilterOutletContract> = {
  filter: {
    set_outlet_guid: false,
    outlet_guid: '',
    set_partner_organization_guid: false,
    partner_organization_guid: '',
    set_status: false,
    status: [],
    set_date: false,
    start_date: null,
    end_date: null,
    set_expiring_in_month: true,
    expiring_in_month: 2,
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}

export type OutletContract = {
  guid?: string
  length?: string
  status?: string
  remarks?: string
  end_date?: Date
  signed_by?: string
  additional?: string
  created_at?: Date
  created_by?: string
  start_date?: string
  updated_at?: Date
  updated_by?: string
  file_upload?: FileUpload
  outlet_data?: Outlet
}

export type FileUpload = {
  url?: string
  file_name?: string
  file_extension?: string
}

export type Outlet = {
  guid?: string
  name?: string
  email?: string
  area?: string
  region_id?: string
  region_name?: string
  city_id?: string
  city_name?: string
  brand_id?: string
  group_id?: string
  image_url?: string
  brand_name?: string
  sub_brand_name?: string
  group_name?: string
  url_tiktok?: string
  outlet_code?: string
  url_website?: string
  phone_number?: string
  sub_brand_id?: string
  url_instagram?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type OutletContractDetail = {
  guid?: string
  outlet_guid?: string
  outlet_data?: Outlet
  partner_organization_guid?: string
  partner_organization_data?: PartnerOrganization
  start_date?: string
  end_date?: string
  length?: string
  share_profit_outlet?: number
  share_profit_partner?: number
  service_charge_outlet?: number
  service_charge_partner?: number
  signed_by?: string
  remarks?: string
  file_upload?: FileUpload
  additional?: string
  status?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type OutletContractResponse = BaseResponse<Array<OutletContract>>
// export type OutletContractDetailResponse = BaseResponse<OutletContractDetail>
