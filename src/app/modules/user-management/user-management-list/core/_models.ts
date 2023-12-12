import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {ID, Response} from '../../../../../_metronic/helpers'

export type User = {
  id?: ID
  name?: string
  avatar?: string
  email?: string
  position?: string
  role?: string
  last_login?: string
  two_steps?: boolean
  joined_day?: string
  online?: boolean
  initials?: {
    label: string
    state: string
  }
}

export type IamAccessFilter = {
  set_job_id?: boolean
  job_id?: string
  set_department_id?: boolean
  department_id?: string
  set_property_id?: boolean
  property_id?: string
  set_brand_id?: boolean
  brand_id?: string
  set_group_id?: boolean
  group_id?: string
}

export type IamAccess = {
  guid?: string
  job_id?: CommonId
  job_level?: string
  department_id?: CommonId
  outlet_id?: CommonId
  sub_brand_id?: CommonId
  brand_id?: CommonId
  group_id?: CommonId
  menu_access?: null
  has_access_notification?: HasAccessNotification
  has_access_dropdown?: HasAccessDropdown
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: string
}

export type CommonId = {
  id?: string
  name?: string
}

export type HasAccessDropdown = {
  group?: boolean
  brand?: boolean
  sub_brand?: boolean
  outlet?: boolean
}

export type HasAccessNotification = {
  hotel_contract?: boolean
  employee_contract?: boolean
}

export type UsersQueryResponse = Response<Array<User>>
export type ListIamAccessResponse = BaseResponse<Array<IamAccess>>
export type IamAccessResponse = BaseResponse<any>
export type IamAccessDetailResponse = BaseResponse<IamAccess>

export const initialUser: User = {
  avatar: 'avatars/300-6.jpg',
  position: 'Art Director',
  role: 'Administrator',
  name: '',
  email: '',
}

export const initialFilterIam: BaseRequest<IamAccessFilter> = {
  filter: {
    set_job_id: false,
    job_id: '',
    set_department_id: false,
    department_id: '',
    set_property_id: false,
    property_id: '',
    set_brand_id: false,
    brand_id: '',
    set_group_id: false,
    group_id: '',
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
