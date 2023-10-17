import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export type Media = {
  filename?: string;
  url?: number;
}

export type MediaResponse = BaseResponse<Array<Media>>