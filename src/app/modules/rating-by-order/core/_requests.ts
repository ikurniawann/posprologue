import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {FilterRating, ListRatingResponse} from './_models'

const BOOKING_URL = '/booking-services'
const RATING_LIST_URL = `${BOOKING_URL}/booking/rating/list`

const getRatings = (body: BaseRequest<FilterRating>): Promise<ListRatingResponse> => {
  return axios.post(RATING_LIST_URL, body).then((d: AxiosResponse<ListRatingResponse>) => d.data)
}

export {getRatings}
