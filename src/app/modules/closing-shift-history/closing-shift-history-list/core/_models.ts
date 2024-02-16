import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface FilterClosingShiftHistory {
  set_transaction_number?: boolean
  shift_guid?: string
  transaction_number?: string
  limit_data?: number
  offset_page?: number
}

export interface ClosingShiftHistory {
  transaction_guid?: string;
  employee?: Employee;
  transaction_number?: string;
  order_date?: Date;
  type_order?: null;
  type_facility?: null;
  therapist?: Employee;
  grandtotal?: number;
  payment_method_name?: string;
  payment_channel_name?: string;
  status_transaction?: string;
  status_close_shift?: boolean;
}

export interface Employee {
  guid?: null | string;
  name?: null | string;
}

export type ClosingShiftHistoryQueryResponse = BaseResponse<Array<ClosingShiftHistory>>

export const initialFilter: FilterClosingShiftHistory = {
  shift_guid: '',
  set_transaction_number: false,
  transaction_number: '',
  limit_data: 100,
  offset_page: 1
}
