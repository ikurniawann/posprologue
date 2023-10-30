import { BaseResponse } from "@/_metronic/helpers/crud-helper/base-list-response";
import { BaseRequest } from "@/_metronic/helpers/crud-helper/base-request";

export interface FilterProductVariant {
    set_product_id?: boolean;
    product_id?: string;
    set_sku?: boolean;
    sku?: string;
    set_barcode?: boolean;
    barcode?: string;
    set_type?: boolean;
    type?: string;
    set_variant?: boolean;
    variant?: string;
}

export const initialFilterProductVariant: BaseRequest<FilterProductVariant> = {
    filter: {
        set_product_id: false,
        product_id: "",
        set_sku: false,
        sku: "",
        set_barcode: false,
        barcode: "",
        set_type: false,
        type: "",
        set_variant: false,
        variant: ""
    },
    limit: 50,
    page: 1,
    order: 'created_at',
    sort: 'ASC',
}

export interface ProductVariant {
    sku?: string;
    width?: number;
    height?: number;
    length?: number;
    weight?: number;
    barcode?: string;
    product_id?: string;
    combination?: Combination[];
}

export interface Combination {
    type?: string;
    variant?: string;
    product_variant_id?: string;
}

export type ProductVariantResponse = BaseResponse<Array<ProductVariant>>