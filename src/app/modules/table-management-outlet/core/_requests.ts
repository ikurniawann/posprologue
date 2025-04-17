import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import {
  CreateTableOutlet,
  FilterTableOutlet,
  TableOutlet
} from './_models'

const GET_TABLE_OUTLET_LIST = '/transaction-services/table-management/master/list'
const CREATE_TABLE_OUTLET = '/transaction-services/table-management/master'
const UPDATE_TABLE_OUTLET = '/transaction-services/table-management/master'
const GET_DETAIL_TABLE_OUTLET = '/transaction-services/table-management/master'
const DELETE_TABLE_OUTLET = '/transaction-services/table-management/master'
const UPDATE_TABLE_OUTLET_STATUS = '/transaction-services/table-management/master'

const getTableOutlet = (body: BaseRequest<FilterTableOutlet>): Promise<BaseResponse<Array<TableOutlet>>> => {
  return axios
    .post(`${GET_TABLE_OUTLET_LIST}`, body)
    .then((d: AxiosResponse<BaseResponse<Array<TableOutlet>>>) => d.data)
}

const deleteTableOutlet = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .delete(`${DELETE_TABLE_OUTLET}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const getTableOutletById = (id: string | undefined): Promise<BaseResponse<TableOutlet>> => {
  return axios
    .get(`${GET_DETAIL_TABLE_OUTLET}/${id}`)
    .then((d: AxiosResponse<BaseResponse<TableOutlet>>) => d.data)
}

const createTableOutlet = (body: CreateTableOutlet): Promise<BaseResponse<any>> => {
  return axios
    .post(`${CREATE_TABLE_OUTLET}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateStatusTableOutlet = (id: string, body: any): Promise<BaseResponse<any>> => {
  const request = {
    table_group_guid: body.table_group.guid,
    outlet_guid: id,
    name: body.name,
    pax: body.pax,
    status: body.status.toLowerCase() === 'active' ? 'nonactive' : 'active',
  }
  return axios
    .put(`${UPDATE_TABLE_OUTLET}/${body.guid}`, request)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateTableOutlet = (id: string, body: any): Promise<BaseResponse<any>> => {
  return axios
    .put(`${UPDATE_TABLE_OUTLET}/${id}`, body)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

const updateTableOutletStatus = (id: string): Promise<BaseResponse<any>> => {
  return axios
    .put(`${UPDATE_TABLE_OUTLET_STATUS}/${id}`)
    .then((d: AxiosResponse<BaseResponse<any>>) => d.data)
}

export {
  deleteTableOutlet, getTableOutlet,
  getTableOutletById,
  createTableOutlet,
  updateTableOutlet,
  updateTableOutletStatus,
  updateStatusTableOutlet
}

