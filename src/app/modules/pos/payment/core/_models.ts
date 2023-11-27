import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response';
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request';

export interface Payment {
  transaction_guid?:     string;
    payment_method_guid?:  string;
    payment_channel_guid?: string;
    amount?:               number;
    remarks?:              string;
}


export type PaymentQueryResponse = BaseResponse<Array<Payment>>

export const initialPayment: Payment = {
    transaction_guid: '',
    payment_method_guid: '',
    payment_channel_guid: '',
    amount: 0,
    remarks: ''
}