import Axios, {AxiosRequestHeaders} from 'axios'
import {AUTH_LOCAL_STORAGE_KEY} from '../../../app/modules/auth'

interface AlayaHeaderProps extends AxiosRequestHeaders {
  token: string
}

const axios = Axios.create({
  baseURL: process.env.REACT_APP_BASE_API_URL,
})

axios.interceptors.request.use(async (request) => {
  const token = localStorage.getItem(AUTH_LOCAL_STORAGE_KEY)
  //   const {url} = request
  // insert token when needed
  // if (token && noNeedTokenForUrl(url as string)) {
  request.headers = {
    token,
  } as AlayaHeaderProps

  return request
})

export {axios}
