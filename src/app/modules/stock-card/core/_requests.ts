import { FilterStockCard, StockCardQueryResponse } from './_models'
import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'

const PRODUCT_API_URL = '/product-services'
const GET_STOCK_CARD = '/raw-material/log-stock/card'

const getStockCards = (
  body: FilterStockCard
): Promise<StockCardQueryResponse> => {
  return axios
    .post(`${PRODUCT_API_URL}${GET_STOCK_CARD}`, body)
    .then((d: AxiosResponse<StockCardQueryResponse>) => d.data)
}

export {getStockCards}