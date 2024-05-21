import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { FilterBmoProduct } from './_models'
import { initialFilter } from './_models'

interface ProductBomRequest {
  state: BaseRequest<FilterBmoProduct>
  updateState: (updates: Partial<BaseRequest<FilterBmoProduct>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => { },
}

export const useProductBomRequest = create<ProductBomRequest>()(
  devtools((set) => ({
    state: initialQueryRequest.state,
    updateState: (by) => set(() => ({ state: by })),
  }))
)
