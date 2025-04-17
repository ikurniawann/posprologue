import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request';

export interface FilterTableOutlet {
  set_name?:      boolean;
  name_value?:    string;
  set_table_group_guid?:      boolean;
  value_table_group_guid?:    string;
  set_outlet_guid?:      boolean;
  outlet_guid_value?:    string;
  set_status?:    boolean;
  status_value?:  boolean;
}

export const initialFilterTableOutlet: BaseRequest<FilterTableOutlet> = {
  filter: {
    set_name: false,
    name_value: '',
    set_table_group_guid: false,
    value_table_group_guid: '',
    set_outlet_guid: false,
    outlet_guid_value: '',
    set_status: false,
    status_value: false,
  },
  limit: 10000,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export interface TableOutlet {
  guid?:        string;
  table_group?: CreatedBy;
  name?:        string;
  pax?:         number;
  status?:      string;
  created_at?:  string;
  created_by?:  CreatedBy;
  updated_at?:  string;
  updated_by?:  CreatedBy;
  deleted_at?:  string;
  deleted_by?:  CreatedBy;
}

export interface CreatedBy {
  guid?: string;
  name?: string;
}

export interface CreateTableOutlet {
  table_group_guid?: string;
  table_master?:     TableMaster[];
}

export interface TableMaster {
  name?:   string;
  status?: string;
  pax?:    number;
}



export type TableOutletResponse = BaseResponse<Array<TableOutlet>>
