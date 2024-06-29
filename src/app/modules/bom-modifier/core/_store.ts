import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {create} from 'zustand'
import {devtools} from 'zustand/middleware'
import {FilterModifierBom} from './_models'
import {initialFilter} from './_models'

interface ModifierBomRequest {
  state: BaseRequest<FilterModifierBom>
  updateState: (updates: Partial<BaseRequest<FilterModifierBom>>) => void
}

const initialQueryRequest = {
  state: initialFilter,
  updateState: () => {},
}

export const useModifierBomRequest = create<ModifierBomRequest>()(
  devtools((set) => ({
    state: initialQueryRequest.state,
    updateState: (by) => set(() => ({state: by})),
  }))
)
