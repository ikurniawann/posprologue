import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {axios} from '@/_metronic/helpers/network/Axios'
import {AxiosResponse} from 'axios'
import {FilterRating, ListRatingResponse, RatingDetailResponse} from './_models'

const BOOKING_URL = '/booking-services'
const RATING_URL = `${BOOKING_URL}/booking/rating`
const RATING_LIST_URL = `${RATING_URL}/list`

const getRatings = (body: BaseRequest<FilterRating>): Promise<ListRatingResponse> => {
  return axios.post(RATING_LIST_URL, body).then((d: AxiosResponse<ListRatingResponse>) => d.data)
}

const getRatingById = (id: string): Promise<RatingDetailResponse> => {
  return axios.get(`${RATING_URL}/${id}`).then((d: AxiosResponse<RatingDetailResponse>) => d.data)
}

export {getRatings, getRatingById}
