import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { FilterBmoRawMaterial, initialFilter } from './_models'

interface RawMaterialBomRequest {
  state: BaseRequest<FilterBmoRawMaterial>
  updateState: (updates: Partial<BaseRequest<FilterBmoRawMaterial>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => { },
}

export const useRawMaterialBomRequest = create<RawMaterialBomRequest>()(
  devtools((set) => ({
    state: initialQueryRequest.state,
    updateState: (by) => set(() => ({ state: by })),
  }))
)
