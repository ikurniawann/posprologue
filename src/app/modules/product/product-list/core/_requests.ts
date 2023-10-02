import {Response} from '../../../../../_metronic/helpers'
import {dummyProduct} from './_dummy'
import {Product, ProductQueryResponse} from './_models'
import qs from 'qs'

const API_URL = ''

const getProducts = (query: string): Promise<ProductQueryResponse> => {
  const queryObj = qs.parse(query)
  let data = dummyProduct
  if (queryObj?.page === '1') {
    data = dummyProduct.filter((_, i) => i <= 9)
  }
  if (queryObj?.page === '2') {
    data = dummyProduct.filter((_, i) => i > 9)
  }
  if (queryObj?.page !== '1' && queryObj?.page !== '2') {
    data = []
  }
  return new Promise<ProductQueryResponse>((resolve) => {
    const res: Response<Array<Product>> = {
      data,
      payload: {
        pagination: {
          page: parseInt(queryObj?.page as string),
          items_per_page: 10,
        },
      },
    }
    resolve(res)
  })
}

export {getProducts}
