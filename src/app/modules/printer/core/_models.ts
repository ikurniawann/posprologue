import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'

export interface FilterPrinter {
  set_name?:      boolean;
  name_value?:    string;
  set_outlet_id?:      boolean;
  outlet_id_value?:    string;
  set_is_main?:   boolean;
  is_main_value?: boolean;
  set_status?:    boolean;
  status_value?:  boolean;
}

export const initialFilterPrinter: BaseRequest<FilterPrinter> = {
  filter: {
    set_name: false,
    name_value: '',
    set_outlet_id: false,
    outlet_id_value: '',
    set_is_main: false,
    is_main_value: false,
    set_status: false,
    status_value: false,
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}

export interface Printer {
  guid?:                  string;
  name?:                  string;
  outlet_id?:             CreatedBy;
  ip_address?:            string;
  is_main?:               boolean;
  status?:                boolean;
  category_product_guid?: string[];
  created_at?:            string;
  created_by?:            CreatedBy;
  updated_at?:            string;
  updated_by?:            CreatedBy;
}

export interface CreatedBy {
  guid?: string;
  name?: string;
}

export interface CreatePrinter {
  name?:                  string;
  outlet_id?:             string;
  ip_address?:            string;
  is_main?:               boolean;
  status?:                boolean;
  category_product_guid?: string[];
}


export type PrinterResponse = BaseResponse<Array<Printer>>
