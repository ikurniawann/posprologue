import Axios, {AxiosRequestHeaders} from 'axios'
import {TOKEN} from '../../../app/modules/auth'
import {API_MESSAGE} from './network-consts'
import * as auth from '@/app/modules/auth/core/AuthHelpers'

interface AlayaHeaderProps extends AxiosRequestHeaders {
  token: string
}

const axios = Axios.create({
  baseURL: process.env.REACT_APP_BASE_API_URL,
})

axios.interceptors.request.use(async (request) => {
  const token = localStorage.getItem(TOKEN)

  request.headers = {
    token,
  } as AlayaHeaderProps

  return request
})

axios.interceptors.response.use(undefined, async (error) => {
  const {response, config} = error
  if (!config) {
    return Promise.reject(error)
  }

  if (response) {
    const {
      data: {message},
    } = response

    // token not provided
    if (message === API_MESSAGE.TOKEN_NOT_FOUND) {
      const token = await auth.fetchToken()
      config._retry = true
      config.headers = {
        ...config.headers,
        token,
      }
      return axios(config)
    }

    // token expired
    if (message === API_MESSAGE.UNAUTHORIZED) {
      // const token = await auth.refreshToken();
      // config._retry = true;
      // config.headers = {
      //   token,
      // };
      // return axios(config);
    }

    // not logged in
    if (message === API_MESSAGE.USER_NOT_LOGGED_IN) {
      // storage.setLoggedIn(false);
      window.location.href = '/login'
    }
  }
  return error
})

export {axios}
