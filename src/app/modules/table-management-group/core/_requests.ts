import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  CreateTableGroup,
  FilterTableGroup,
  TableGroup
} from './_models'
import { useParams } from 'react-router-dom'

const GET_TABLE_GROUP_LIST = '/transaction-services/table-management/group/list'
const CREATE_TABLE_GROUP = '/transaction-services/table-management/group'
const UPDATE_TABLE_GROUP = '/transaction-services/table-management/group'
const GET_DETAIL_TABLE_GROUP = '/transaction-services/table-management/group'
const DELETE_TABLE_GROUP = '/transaction-services/table-management/group'
const UPDATE_TABLE_GROUP_STATUS = '/transaction-services/table-management/group'

const getTableGroup = (body: BaseRequest<FilterTableGroup>): Promise<BaseResponse<Array<TableGroup>>> => {
  return axios
    .post(`${GET_TABLE_GROUP_LIST}`, body)
    .then((d: AxiosResponse<BaseResponse<Array<TableGroup>>>) => d.data)
}

const deleteTableGroup = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${DELETE_TABLE_GROUP}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const getTableGroupById = (id: string | undefined): Promise<BaseResponse<TableGroup>> => {
  return axios
    .get(`${GET_DETAIL_TABLE_GROUP}/${id}`)
    .then((d: AxiosResponse<BaseResponse<TableGroup>>) => d.data)
}

const createTableGroup = (body: CreateTableGroup): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CREATE_TABLE_GROUP}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateTableGroup = (id: string, body: CreateTableGroup): Promise<BaseResponse<any>> => {
  return axios
    .put(`${UPDATE_TABLE_GROUP}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateTableStatusGroup = (id: string, body: any): Promise<BaseResponse<any>> => {
  const request = {
    outlet_guid: id,
    name: body.name,
    status: body.status.toLowerCase() === 'active' ? 'nonactive' : 'active',
  }
  return axios
    .put(`${UPDATE_TABLE_GROUP}/${body.guid}`, request)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateTableGroupStatus = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .put(`${UPDATE_TABLE_GROUP_STATUS}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  deleteTableGroup, getTableGroup,
  getTableGroupById,
  createTableGroup,
  updateTableGroup,
  updateTableGroupStatus,
  updateTableStatusGroup
}

