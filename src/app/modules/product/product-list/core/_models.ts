import {Response} from '../../../../../_metronic/helpers'

export type Product = {
  photo?: string
  name?: string
  category?: string
  brand?: string
  description?: string
}

export type ProductQueryResponse = Response<Array<Product>>

export const initialProduct: Product = {
  photo: 'https://picsum.photos/400x400',
  name: 'Product A',
  category: 'Category A',
  brand: 'Brand A',
  description:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
}
