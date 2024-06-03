import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {create} from 'zustand'
import {devtools} from 'zustand/middleware'
import {FilterProductionRawMaterialInHouseProcess, initialFilter} from './_models'

interface ProductionRawMaterialInHouseProcessrequest {
  state: BaseRequest<FilterProductionRawMaterialInHouseProcess>
  updateState: (updates: Partial<BaseRequest<FilterProductionRawMaterialInHouseProcess>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

export const useProductionRawMaterialInHouseProcessRequest =
  create<ProductionRawMaterialInHouseProcessrequest>()(
    devtools((set) => ({
      state: initialQueryRequest.state,
      updateState: (by) => set(() => ({state: by})),
    }))
  )
