import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type ValueBrand = {
  value?: string
}

export const initialValueBrand: ValueBrand = {
  value: '',
}

export type FilterMasterData = {
  set_parent_id?: boolean;
  parent_id?: string;
  set_category?: boolean;
  category?: string;
  set_value?: boolean;
  value?: string;
}

export const initialFilterMasterData: BaseRequest<FilterMasterData> = {
  filter: {
    set_parent_id: false,
    parent_id: "",
    set_category: false,
    category: "",
    set_value: false,
    value: ""
  },
  limit: 1000,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}

export type MasterData = {
  guid?: string;
  id?: number;
  parent_id?: string;
  category?: string;
  value?: string;
  status?: string;
}

export type MasterDataResponse = BaseResponse<Array<MasterData>>