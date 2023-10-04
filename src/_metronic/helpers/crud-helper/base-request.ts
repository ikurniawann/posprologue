export type BaseRequest<T> = {
  filter?: T
  limit?: number
  page?: number
  order?: string
  sort?: 'ASC' | 'DESC'
}
