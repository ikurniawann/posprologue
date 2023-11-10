import {AxiosResponse} from 'axios'
import {axios} from '@/_metronic/helpers/network/Axios'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import { ApprovalConfigurationUserQueryResponse, FilterApprovalConfigurationUser } from './_model'

const HR_API_URL = '/hr-services'
const GET_APPROVAL_CONFIGURATION_USER = '/approval/workflow/user/list'

const getApprovalConfigurationUserDropdown = (
  body: BaseRequest<FilterApprovalConfigurationUser>
): Promise<ApprovalConfigurationUserQueryResponse> => {
  return axios
    .post(`${HR_API_URL}${GET_APPROVAL_CONFIGURATION_USER}`, body)
    .then((d: AxiosResponse<ApprovalConfigurationUserQueryResponse>) => d.data)
}

export {getApprovalConfigurationUserDropdown}