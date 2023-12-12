import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {SidebarDetailResponse, SidebarListResponse, SidebarResponse} from './_models'

export const AUTH_URL = '/authorization'
export const SIDEBAR_URL = `${AUTH_URL}/menu`
export const SIDEBAR_LIST_URL = `${SIDEBAR_URL}/`

const getSidebars = (): Promise<SidebarListResponse> => {
  return axios.get(SIDEBAR_LIST_URL).then((d: AxiosResponse<SidebarListResponse>) => d.data)
}

const createSidebar = (body: any): Promise<SidebarResponse> => {
  return axios.post(SIDEBAR_URL, body).then((d: AxiosResponse<SidebarResponse>) => d.data)
}

const updateSidebar = (id: string, body: any): Promise<SidebarResponse> => {
  return axios.put(`${SIDEBAR_URL}/${id}`, body).then((d: AxiosResponse<SidebarResponse>) => d.data)
}

const getSidebar = (id: string): Promise<SidebarDetailResponse> => {
  return axios.get(`${SIDEBAR_URL}/${id}`).then((d: AxiosResponse<SidebarDetailResponse>) => d.data)
}

const deleteSidebar = (id?: string): Promise<SidebarResponse> => {
  return axios.delete(`${SIDEBAR_URL}/${id}`).then((d: AxiosResponse<SidebarResponse>) => d.data)
}

export {getSidebars, createSidebar, updateSidebar, deleteSidebar, getSidebar}
