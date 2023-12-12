import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

export type Sidebar = {
  id?: string
  text?: string
  icon?: string
  url_path?: string
  code?: string
  has_page?: boolean
  slug?: string
  level?: number
  status?: string
  parent_menu_id?: string
  order_number?: number
  has_access?: HasAccess
  sub_menu?: Array<Sidebar> | null
  parent_menu?: ParentMenu
}

export type HasAccess = {
  is_create?: boolean
  is_read?: boolean
  is_update?: boolean
  is_delete?: boolean
  is_change_project?: boolean
}

export type ParentMenu = {
  id?: string
  text?: string
}

export type SidebarListResponse = BaseResponse<Array<Sidebar>>
export type SidebarResponse = BaseResponse<any>
export type SidebarDetailResponse = BaseResponse<Sidebar>
