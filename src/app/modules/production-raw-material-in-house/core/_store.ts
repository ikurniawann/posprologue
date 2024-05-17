import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { FilterProductionRawMaterialInHouse, initialFilter } from './_models'

interface ProductionRawMaterialInHouseRequest {
  state: BaseRequest<FilterProductionRawMaterialInHouse>
  updateState: (updates: Partial<BaseRequest<FilterProductionRawMaterialInHouse>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => { },
}

export const useProductionRawMaterialInHouseRequest = create<ProductionRawMaterialInHouseRequest>()(
  devtools((set) => ({
    state: initialQueryRequest.state,
    updateState: (by) => set(() => ({ state: by })),
  }))
)
