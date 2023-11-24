import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface PaymentChannel {
  guid?:                     string;
    logo_url?:                 string;
    created_at?:               Date;
    created_by?:               string;
    updated_at?:               null;
    updated_by?:               null;
    qr_code_url?:              string;
    platform_fee?:             number;
    payment_method?:           PaymentMethod;
    platform_fee_type?:        string;
    payment_service_fee?:      number;
    payment_channel_name?:     string;
    status_payment_channel?:   boolean;
    payment_service_fee_type?: string;
}

export interface PaymentMethod {
  guid?:                string;
  payment_method_name?: string;
}

export interface FilterPaymentChannel {
  set_guid?:                   boolean;
    guid_value?:                 string;
    set_payment_method_guid?:    boolean;
    payment_method_guid_value?:  string;
    set_payment_channel_name?:   boolean;
    payment_channel_name_value?: string;
    set_status_payment_channel?: boolean;
    status_payment_channel?:     boolean;
}

export type PaymentChannelQueryResponse = BaseResponse<Array<PaymentChannel>>

export const initialFilter: BaseRequest<FilterPaymentChannel> = {
  filter: {
    set_guid: false,
guid_value: '',
set_payment_method_guid: false,
payment_method_guid_value: '',
set_payment_channel_name: false,
payment_channel_name_value: '',
set_status_payment_channel: true,
status_payment_channel: true
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
