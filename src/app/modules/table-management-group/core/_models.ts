import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export interface FilterTableGroup {
  set_name?:      boolean;
  name_value?:    string;
  set_status?:    boolean;
  status_value?:  boolean;
  set_outlet_guid?:      boolean;
  outlet_guid_value?:    string;
}

export const initialFilterTableGroup: BaseRequest<FilterTableGroup> = {
  filter: {
    set_name: false,
    name_value: '',
    set_outlet_guid: false,
    outlet_guid_value: '',
    set_status: false,
    status_value: false,
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export interface TableGroup {
  guid?:       string;
  name?:       string;
  status?:     string;
  created_at?: string;
  created_by?: CreatedBy;
  updated_at?: string;
  updated_by?: CreatedBy;
  deleted_at?: string;
  deleted_by?: CreatedBy;
}

export interface CreatedBy {
  guid?: string;
  name?: string;
}

export interface CreateTableGroup {
  name?:                  string;
  status?:                string;
}


export type TableGroupResponse = BaseResponse<Array<TableGroup>>
