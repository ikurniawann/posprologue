import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {IamResponse, MenuAccessListResponse} from './_model'

export const AUTH_URL = '/authorization'
export const MENU_LIST_URL = `${AUTH_URL}/menu/`
export const IAM_URL = `${AUTH_URL}/iam-access`

const getAccessList = (): Promise<MenuAccessListResponse> => {
  return axios.get(MENU_LIST_URL).then((d: AxiosResponse<MenuAccessListResponse>) => d.data)
}

const createAccess = (body: any): Promise<IamResponse> => {
  return axios.post(IAM_URL, body).then((d: AxiosResponse<IamResponse>) => d.data)
}

const updateAccess = (id: string, body: any): Promise<IamResponse> => {
  return axios.put(`${IAM_URL}/${id}`, body).then((d: AxiosResponse<IamResponse>) => d.data)
}

const deleteAccess = (id: string): Promise<IamResponse> => {
  return axios.delete(`${IAM_URL}/${id}`).then((d: AxiosResponse<IamResponse>) => d.data)
}

export {getAccessList, createAccess, updateAccess, deleteAccess}
