import { BaseResponse } from '@/_metronic/helpers/crud-helper/base-list-response'

export type Media = {
  filename?: string;
  url?: string;
}

export type MediaResponse = BaseResponse<Media>