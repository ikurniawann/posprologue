import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import { MediaResponse } from './_models'

const MEDIA_API_URL = '/media-services'
const MEDIA_UPLOAD = '/bucket/upload'

const mediaUpload = (
  file: File
): Promise<MediaResponse> => {
  const data = new FormData();
	data.append('file', file);
  return axios
    .post(`${MEDIA_API_URL}${MEDIA_UPLOAD}`, data)
    .then((d: AxiosResponse<MediaResponse>) => d.data)
}

export {mediaUpload}