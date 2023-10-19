import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'

export interface Cms {
  guid?:            string;
  tags?:            string[];
  title?:           string;
  content?:         string;
  category?:        string[];
  tags_data?:       Datum[];
  created_at?:      Date;
  created_by?:      string;
  updated_at?:      null;
  updated_by?:      null;
  file_upload?:     FileUpload[];
  status_post?:     string;
  category_data?:   Datum[];
  platform_type?:   string;
  thumbnail_image?: string[];
}

export interface Datum {
  guid?:     string;
  category?: string;
}

export interface FileUpload {
  url:            string;
  file_name:      string;
  file_extension: string;
}

export interface FilterCms {
  set_title?:         boolean;
    title?:             string;
    set_content?:       boolean;
    content?:           string;
    set_platform_type?: boolean;
    platform_type?:     any[];
    set_status_post?:   boolean;
    status_post?:       any[];
    set_category?:      boolean;
    category?:          any[];
    set_tags?:          boolean;
    tags?:              any[];
}

export type CmsQueryResponse = BaseResponse<Array<Cms>>

export const initialFilter: BaseRequest<FilterCms> = {
  filter: {
    set_title: false,
    title: '',
    set_content: false,
    content: '',
    set_platform_type: false,
    platform_type: [],
    set_status_post: false,
    status_post: [],
    set_category: false,
    category: [],
    set_tags: false,
    tags: []
  },
  limit: 10,
  page: 1,
  order: 'created_at',
  sort: 'DESC',
}
