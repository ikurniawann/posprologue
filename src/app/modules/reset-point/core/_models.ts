import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface FilterResetPoint {
  set_guid?: boolean;
  guid?: string;
  set_date?: boolean;
  start_date?: null;
  end_date?: null;
  set_month?: boolean;
  month?: number;
  set_year?: boolean;
  year?: number;
}

export interface ResetPoint {
  guid?: string;
  reset_date?: Date;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export type ResetPointQueryResponse = BaseResponse<Array<ResetPoint>>

export const initialFilter: BaseRequest<FilterResetPoint> = {
  filter: {
    set_guid: false,
    guid: '',
    set_date: false,
    start_date: null,
    end_date: null,
    set_month: false,
    month: 0,
    set_year: false,
    year: 0
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}
