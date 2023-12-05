import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';

export interface PaymentChannel {
  guid?: string;
  logo_url?: string;
  created_at?: Date;
  created_by?: string;
  updated_at?: null;
  updated_by?: null;
  qr_code_url?: string;
  platform_fee?: number;
  payment_method?: PaymentMethod;
  platform_fee_type?: string;
  payment_service_fee?: number;
  payment_channel_name?: string;
  status_payment_channel?: boolean;
  payment_service_fee_type?: string;
}

export interface PaymentMethod {
  guid?: string;
  payment_method_name?: string;
}

export interface FilterPaymentChannel {
  set_guid?: boolean;
  guid_value?: string;
  set_payment_method_guid?: boolean;
  payment_method_guid_value?: string;
  set_payment_channel_name?: boolean;
  payment_channel_name_value?: string;
  set_status_payment_channel?: boolean;
  status_payment_channel?: boolean;
}

export type PaymentChannelQueryResponse = BaseResponse<Array<PaymentChannel>>

export const initialFilterPaymentChannel: BaseRequest<FilterPaymentChannel> = {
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


export const IPaymentDummyState: PaymentChannel[] = [
  {
    guid: '79b83dc9-c67e-4ff1-a8c0-af4c6f5b9900',
    logo_url: '',
    qr_code_url: '',
    platform_fee: 0.00,
    payment_method: {
      guid: '6343d316-70ea-465e-8165-812ea64a3534',
      payment_method_name: 'Cash'
    },
    platform_fee_type: 'decimal',
    payment_service_fee: 0.00,
    payment_channel_name: 'Cash',
    status_payment_channel: true,
    payment_service_fee_type: '0.00'
  },
  {
    guid: 'f57f0fe6-cef1-464a-8b4d-fbd508962952',
    logo_url: '',
    created_by: '',
    updated_at: null,
    updated_by: null,
    qr_code_url: '',
    platform_fee: 0.00,
    payment_method: {
      guid: 'dd30ad40-a809-4c76-bf53-f54585363458',
      payment_method_name: 'Hotel'
    },
    platform_fee_type: 'decimal',
    payment_service_fee: 0.00,
    payment_channel_name: 'Charge in Room',
    status_payment_channel: true,
    payment_service_fee_type: '0.00'
  },
  {
    guid: '254c4329-bb7a-44dc-92a8-0f6d28acc70f',
    logo_url: '',
    created_by: '',
    updated_at: null,
    updated_by: null,
    qr_code_url: '',
    platform_fee: 0.00,
    payment_method: {
      guid: '3d3a8e08-3142-4019-a939-be03fbd01033',
      payment_method_name: 'Bank'
    },
    platform_fee_type: 'decimal',
    payment_service_fee: 0.00,
    payment_channel_name: 'QRIS',
    status_payment_channel: true,
    payment_service_fee_type: '0.00'
  },
  {
    guid: 'f11fa741-3a32-4fcb-a53f-b0ce71bcec10',
    logo_url: '',
    qr_code_url: '',
    platform_fee: 0.00,
    payment_method: {
      guid: '3d3a8e08-3142-4019-a939-be03fbd01033',
      payment_method_name: 'Bank'
    },
    platform_fee_type: 'decimal',
    payment_service_fee: 0.00,
    payment_channel_name: 'Debit / Credit (EDC)',
    status_payment_channel: true,
    payment_service_fee_type: '0.00'
  },
  {
    guid: '478101ee-4074-402e-9142-08eb23d21439',
    logo_url: '',
    qr_code_url: '',
    platform_fee: 0.00,
    payment_method: {
      guid: '44dbe71e-5f81-457a-9478-7ca86c596b54',
      payment_method_name: 'Other'
    },
    platform_fee_type: 'decimal',
    payment_service_fee: 0.00,
    payment_channel_name: 'Complimentary Voucher',
    status_payment_channel: true,
    payment_service_fee_type: '0.00'
  },
  {
    guid: 'a0641bec-1dff-4586-9380-51ae36cf63eb',
    logo_url: '',
    qr_code_url: '',
    platform_fee: 0.00,
    payment_method: {
      guid: '44dbe71e-5f81-457a-9478-7ca86c596b54',
      payment_method_name: 'Other'
    },
    platform_fee_type: 'decimal',
    payment_service_fee: 0.00,
    payment_channel_name: 'Redeem Voucher',
    status_payment_channel: true,
    payment_service_fee_type: '0.00'
  }
]