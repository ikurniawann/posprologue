export type BaseRequest<T> = {
  filter?: T
  limit?: number
  page?: number
  order?: string
  is_all_data?: boolean
  sort?: 'ASC' | 'DESC'
}
