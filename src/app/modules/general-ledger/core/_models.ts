import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface GeneralLedger {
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
  detail?: DetailAccount[];
}

export interface DetailAccount {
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

export interface FilterGeneralLedger {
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

export type GeneralLedgerQueryResponse = BaseResponse<Array<GeneralLedger>>

export const initialFilter: BaseRequest<FilterGeneralLedger> = {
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
    set_journal_date_range: false,
    journal_date_from: '0001-01-01T00:00:00Z',
    journal_date_to: '0001-01-01T00:00:00Z'
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
