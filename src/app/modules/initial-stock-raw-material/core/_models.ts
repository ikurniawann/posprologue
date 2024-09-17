import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'

export type FilterInitialStockRawMaterial = {
  outlet_id?: string;
  set_has_price?: boolean;
  has_price?: boolean;
}

export type InitialStockRawMaterial = {
  guid?: string;
  raw_material_price_id?: string;
  category_id?: string;
  category_data?: CategoryData;
  sku?: string;
  barcode?: string;
  name?: string;
  small_unit_id?: string;
  small_unit_name?: string;
  large_unit_id?: string;
  large_unit_name?: string;
  conversion?: number;
  weight?: number;
  image_thumbnail?: string;
  description?: string;
  order_number?: number;
  status_raw_material?: string;
  price?: number;
  minimal_stock?: number;
}

export interface CategoryData {
  guid?: string;
  code_category?: string;
  name?: string;
  description?: string;
  order_number?: number;
  created_at?: Date;
  created_by?: string;
  updated_at?: Date;
  updated_by?: string;
}

export type RawMaterialQueryResponse = BaseResponse<Array<InitialStockRawMaterial>>

export const initialFilter: BaseRequest<FilterInitialStockRawMaterial> = {
  filter: {
    outlet_id: '',
    set_has_price: true,
    has_price: false
  },
  limit: 1000,
  page: 1,
  order: 'created_at',
  sort: 'ASC',
}
