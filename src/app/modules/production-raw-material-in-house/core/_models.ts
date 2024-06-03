import {DATE_FORMAT} from '@/_metronic/helpers'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import moment from 'moment'

export type FilterProductionRawMaterialInHouse = {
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

export type FilterProductionRawMaterialInHouseDetail = {
  set_id_production_raw_material_in_house?: boolean
  id_production_raw_material_in_house?: string
  set_raw_material_id?: boolean
  raw_material_id?: string
  limit?: number
  page?: number
  order?: string
  sort?: string
}

export const initialFilter: BaseRequest<FilterProductionRawMaterialInHouse> = {
  filter: {
    set_id_production_raw_material_in_house: false,
    id_production_raw_material_in_house: '',
    set_outlet_id: false,
    outlet_id: 'f0d8bb5d-ddd4-453a-896b-42875a634157',
    set_supplier_id: false,
    supplier_id: '',
    set_pic_id: false,
    pic_id: '',
    set_date_in_house: true,
    param_date_in_house_from: moment().startOf('month').format(DATE_FORMAT.BASE),
    param_date_in_house_to: moment().endOf('day').format(DATE_FORMAT.BASE),
    set_status_production: false,
    status_production: 'draft',
    set_status_priority: false,
    status_priority: 'medium',
    set_remarks: false,
    remarks: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export const initialFilterProductionDetails: FilterProductionRawMaterialInHouseDetail = {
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

export type ProductionRawMaterialInHouseResponse = BaseResponse<ProductionRawMaterialInHouse[]>
export type ProductionRawMaterialInHouseDetailResponse = BaseResponse<ProductionRawMaterialInHouse>
export type ProductionRawMaterialInHouseProductDetailResponse = BaseResponse<ProductionDetail[]>
export type ProductionRawMaterialInHouseProductSummaryResponse = BaseResponse<Summary>
