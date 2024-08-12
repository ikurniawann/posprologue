import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {create} from 'zustand'
import {devtools} from 'zustand/middleware'
import {FilterInHouseRawMaterial, initialFilter} from './_models'

interface InHouseRawMaterialRequest {
  state: BaseRequest<FilterInHouseRawMaterial>
  updateState: (updates: Partial<BaseRequest<FilterInHouseRawMaterial>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

export const useInHouseRawMaterialRequest = create<InHouseRawMaterialRequest>()(
  devtools((set) => ({
    state: initialQueryRequest.state,
    updateState: (by) => set(() => ({state: by})),
  }))
)
