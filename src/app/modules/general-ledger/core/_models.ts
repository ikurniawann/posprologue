import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment';

export interface GeneralLedger {
  account_code?: string;
  category_data?: CategoryData;
  name?: Name;
  transaction?: Transaction[];
  total_debit?: number;
  total_credit?: number;
  total_balance?: number;
  beginning_balance?: number;
  ending_balance?: number;
}

export interface CategoryData {
  id?: string;
  is_child_category?: boolean;
  order_point?: string;
  category_name?: Name;
  normal_balance?: number;
  assets_liabilities?: number;
}

export interface Name {
  en?: string;
  id?: string;
}

export interface Transaction {
  id?: number;
  journal_id?: string;
  journal_number?: string;
  journal_date?: string;
  journal_type?: string;
  debit?: number;
  credit?: number;
  balance?: number;
  remarks?: string;
}

export interface FilterGeneralLedger {
  set_category_id?: boolean;
  category_id?: string;
  set_category_name?: boolean;
  category_name?: string;
  set_account_id?: boolean;
  account_id?: string;
  set_account_name?: boolean;
  account_name?: string;
  set_outlet_id?: boolean;
  outlet_id?: string;
  set_outlet_name?: boolean;
  outlet_name?: string;
  set_journal_type?: boolean;
  journal_type?: string;
  set_journal_date_range?: boolean;
  journal_date_from?: string;
  journal_date_to?: string;
}

export type GeneralLedgerQueryResponse = BaseResponse<Array<GeneralLedger>>

export const initialFilter: FilterGeneralLedger = {
  set_category_id: false,
  category_id: '',
  set_category_name: false,
  category_name: '',
  set_account_id: false,
  account_id: '',
  set_account_name: false,
  account_name: '',
  set_outlet_id: false,
  outlet_id: '',
  set_outlet_name: false,
  outlet_name: '',
  set_journal_type: false,
  journal_type: '',
  set_journal_date_range: true,
  journal_date_from: moment().local().format('yyyy-MM-DD[T]00:00:00[Z]'),
  journal_date_to: moment().local().format('yyyy-MM-DD[T]23:59:59.999999999')+'Z'
}
