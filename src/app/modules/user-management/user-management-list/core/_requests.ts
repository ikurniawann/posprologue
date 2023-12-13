import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import axios, {AxiosResponse} from 'axios'
import {axios as localAxios} from '@/_metronic/helpers/network/Axios'
import {ID, Response} from '../../../../../_metronic/helpers'
import {
  IamAccessDetailResponse,
  IamAccessFilter,
  IamAccessResponse,
  ListIamAccessResponse,
  User,
  UsersQueryResponse,
} from './_models'

const API_URL = process.env.REACT_APP_THEME_API_URL
const USER_URL = `${API_URL}/user`
const GET_USERS_URL = `${API_URL}/users/query`

export const AUTH_URL = '/authorization'
export const IAM_URL = `${AUTH_URL}/iam-access`
export const IAM_LIST_URL = `${IAM_URL}/list`

const getUsers = (query: string): Promise<UsersQueryResponse> => {
  return axios
    .get(`${GET_USERS_URL}?${query}`)
    .then((d: AxiosResponse<UsersQueryResponse>) => d.data)
}

const getUserById = (id: ID): Promise<User | undefined> => {
  return axios
    .get(`${USER_URL}/${id}`)
    .then((response: AxiosResponse<Response<User>>) => response.data)
    .then((response: Response<User>) => response.data)
}

const createUser = (user: User): Promise<User | undefined> => {
  return axios
    .put(USER_URL, user)
    .then((response: AxiosResponse<Response<User>>) => response.data)
    .then((response: Response<User>) => response.data)
}

const updateUser = (user: User): Promise<User | undefined> => {
  return axios
    .post(`${USER_URL}/${user.id}`, user)
    .then((response: AxiosResponse<Response<User>>) => response.data)
    .then((response: Response<User>) => response.data)
}

const deleteUser = (userId: ID): Promise<void> => {
  return axios.delete(`${USER_URL}/${userId}`).then(() => {})
}

const deleteSelectedUsers = (userIds: Array<ID>): Promise<void> => {
  const requests = userIds.map((id) => axios.delete(`${USER_URL}/${id}`))
  return axios.all(requests).then(() => {})
}

const getIamAccesses = (body: BaseRequest<IamAccessFilter>): Promise<ListIamAccessResponse> => {
  return localAxios
    .post(IAM_LIST_URL, body)
    .then((d: AxiosResponse<ListIamAccessResponse>) => d.data)
}

const getIamAccess = (id: string): Promise<IamAccessDetailResponse> => {
  return localAxios
    .get(`${IAM_URL}/${id}`)
    .then((d: AxiosResponse<IamAccessDetailResponse>) => d.data)
}

const deleteIamAccess = (id: string): Promise<IamAccessResponse> => {
  return localAxios.delete(`${IAM_URL}/${id}`).then((d: AxiosResponse<IamAccessResponse>) => d.data)
}

export {
  getUsers,
  deleteUser,
  deleteSelectedUsers,
  getUserById,
  createUser,
  updateUser,
  getIamAccesses,
  deleteIamAccess,
  getIamAccess,
}
