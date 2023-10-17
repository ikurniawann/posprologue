import Axios, {AxiosRequestHeaders} from 'axios'
import {AUTH_LOCAL_STORAGE_KEY} from '../../../app/modules/auth'

interface AlayaHeaderProps extends AxiosRequestHeaders {
  token: string
}

const axios = Axios.create({
  baseURL: process.env.REACT_APP_BASE_API_URL,
})

axios.interceptors.request.use(async (request) => {
  let token = localStorage.getItem(AUTH_LOCAL_STORAGE_KEY)
  if(request.url?.includes('bucket/upload')){
    token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcHBfbmFtZSI6IndpdC1kZXYiLCJkZXZpY2VfaWQiOiJwb3N0bWFuIiwiZGV2aWNlX3R5cGUiOiIwMDAzMTMxIiwiZXhwIjoxNjk3NTk1OTM1LCJpcF9hZGRyZXNzIjoiIn0.Wt9Z59bV5jngFU7htu7QttFos6_GEYYDqZDKIN50WXU'
  }
  //   const {url} = request
  // insert token when needed
  // if (token && noNeedTokenForUrl(url as string)) {
  request.headers = {
    token,
  } as AlayaHeaderProps

  return request
})

export {axios}
