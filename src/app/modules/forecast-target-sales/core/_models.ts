import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface ForecastTargetSales {
  guid?: string;
  year?: number;
  month?: number;
  remarks?: string;
  outlet_guid?: string;
  outlet_name?: string;
  sales_target?: number;
  product_quantity_target?: number;
  details?: Detail[];
}

export interface Detail {
  month:                   number;
  guid:            string;
  sales_target:            string;
  product_quantity_target: string;
  remarks?:                 string;
}

export interface FilterForecastTargetSales {
  set_outlet_guid?: boolean;
  outlet_guid?: string;
  outlet_name?: string;
  set_year?: boolean;
  year?: number;
}

export type ForecastTargetSalesQueryResponse = BaseResponse<Array<ForecastTargetSales>>

export const initialFilter: BaseRequest<FilterForecastTargetSales> = {
  filter: {
    set_outlet_guid: false,
    outlet_guid: "",
    set_year: false,
    year: 2023
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
