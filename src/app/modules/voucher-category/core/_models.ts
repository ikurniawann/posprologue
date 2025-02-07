import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export interface FilterVoucherCategory {
  set_voucher_category_id?: boolean;
  guid?: string;
  set_name?: boolean;
  name?: string;
  set_status?: boolean;
  status?: boolean;
  set_platform?: boolean;
  platform?: string;
}

export interface VoucherCategory {
  guid?: string;
  name?: string;
  description?: string;
  image_url?: string;
  platform?: string;
  status?: boolean;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export type VoucherCategoryQueryResponse = BaseResponse<Array<VoucherCategory>>

export const initialFilterVoucherCategory: BaseRequest<FilterVoucherCategory> = {
  filter: {
    set_voucher_category_id: false,
    guid: "",
    set_name: false,
    name: "",
    set_status: false,
    status: false,
    set_platform: false,
    platform: "",
  },
  limit: 10,
  page: 1,
  order: 'updated_at',
  sort: 'DESC',
}