import {DATE_FORMAT} from '@/_metronic/helpers'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

export type FilterInHouseRawMaterial = {
  set_id_production_raw_material_in_house?: boolean
  id_production_raw_material_in_house?: string
  set_outlet_id?: boolean
  outlet_id?: string
  set_supplier_id?: boolean
  supplier_id?: string
  set_pic_id?: boolean
  pic_id?: string
  set_date_in_house?: boolean
  param_date_in_house_from?: string
  param_date_in_house_to?: string
  set_status_production?: boolean
  status_production?: string
  set_status_priority?: boolean
  status_priority?: string
  set_remarks?: boolean
  remarks?: string
}

export type FilterInHouseRawMaterialDetail = {
  set_id_production_raw_material_in_house?: boolean
  id_production_raw_material_in_house?: string
  set_raw_material_id?: boolean
  raw_material_id?: string
  limit?: number
  page?: number
  order?: string
  sort?: string
}

export const initialFilter: BaseRequest<any> = {
  filter: {
    set_po_in_house_number: false,
    po_in_house_number: '',
    set_outlet_id: false,
    outlet_id: '',
    set_pic_id: false,
    pic_id: '',
    set_start_date: false,
    start_date_from: '',
    start_date_to: '',
    set_due_date: false,
    due_date_from: '',
    due_date_to: '',
    set_status_po: false,
    status_po: 'draft',
    set_remarks: false,
    remarks: '',
  },
  limit: 10,
  page: 1,
  order: 'id',
  sort: 'DESC',
}

export const initialFilterProductionDetails: FilterInHouseRawMaterialDetail = {
  set_id_production_raw_material_in_house: false,
  id_production_raw_material_in_house: '',
  set_raw_material_id: false,
  raw_material_id: '',
  limit: 10,
  page: 1,
  order: 'DESC',
  sort: 'id',
}

export type Summary = {
  count?: number
  grand_total?: null
}

export type InHouseRawMaterialResponse = BaseResponse<InHouseRawMaterial[]>
export type InHouseRawMaterialDetailResponse = BaseResponse<InHouseRawMaterial>
export type InHouseRawMaterialProductDetailResponse = BaseResponse<ProductionDetail[]>
export type InHouseRawMaterialProductSummaryResponse = BaseResponse<Summary>
