import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment';

export interface JournalHistory {
  id?: string;
  brand_id?: string;
  brand_name?: string;
  sub_brand_id?: string;
  sub_brand_name?: string;
  outlet_id?: string;
  outlet_name?: string;
  outlet_area?: string;
  journal_type?: string;
  journal_number?: string;
  journal_date?: string;
  created_at?: string;
  document_reference?: string;
  memo?: string;
  file_upload?: FileUpload[];
  detail?: Detail[];
}

export interface Detail {
  id?: string;
  account_id?: string;
  account_code?: string;
  account_name?: AccountName;
  debit?: number;
  credit?: number;
  remarks?: string;
  created_at?: Date;
  created_by?: string;
}

export interface AccountName {
  en?: string;
  id?: string;
}

export interface FileUpload {
  file_url?: string;
  file_name?: string;
  file_extension?: string;
}

export interface FilterJournalHistory {
  actor_outlet_id?: string;
  actor_outlet_name?: string;
  set_brand_id?: boolean;
  brand_id?: string;
  set_sub_brand_id?: boolean;
  sub_brand_id?: string;
  set_outlet_id?: boolean;
  outlet_id?: string;
  set_brand_name?: boolean;
  brand_name?: string;
  set_sub_brand_name?: boolean;
  sub_brand_name?: string;
  set_outlet_name?: boolean;
  outlet_name?: string;
  set_journal_type?: boolean;
  journal_type?: string;
  set_journal_number?: boolean;
  journal_number?: string;
  set_journal_date_range?: boolean;
  journal_date_from?: string;
  journal_date_to?: string;
}

export type JournalHistoryQueryResponse = BaseResponse<Array<JournalHistory>>

export const initialFilter: BaseRequest<FilterJournalHistory> = {
  filter: {
    actor_outlet_id: '',
    set_brand_id: false,
    brand_id: '',
    set_sub_brand_id: false,
    sub_brand_id: '',
    set_outlet_id: false,
    outlet_id: '',
    set_brand_name: false,
    brand_name: '',
    set_sub_brand_name: false,
    sub_brand_name: '',
    set_outlet_name: false,
    outlet_name: '',
    set_journal_type: false,
    journal_type: '',
    set_journal_number: false,
    journal_number: '',
    set_journal_date_range: true,
    journal_date_from: moment().local().format('yyyy-MM-DD[T]00:00:00[Z]'),
    journal_date_to: moment().local().format('yyyy-MM-DD[T]23:59:59.999999999')+'Z'
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
