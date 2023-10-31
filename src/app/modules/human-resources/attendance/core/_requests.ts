import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { axios } from '@/_metronic/helpers/network/Axios'
import { AxiosResponse } from 'axios'
import { AttendanceReportResponse, FilterAttendanceReport } from './_models'

const USER_MANAGEMENT_API_URL = '/hr-services'
const GET_ATTENDANCE_REPORT_DAILY_LIST = '/attendance/report-daily'
const GET_ATTENDANCE_REPORT_MONTHLY_LIST = '/attendance/report-monthly'

const getAttendanceReportDaily = (
  body: BaseRequest<FilterAttendanceReport>
): Promise<AttendanceReportResponse> => {
  return axios
    .post(`${USER_MANAGEMENT_API_URL}${GET_ATTENDANCE_REPORT_DAILY_LIST}`, body)
    .then((d: AxiosResponse<AttendanceReportResponse>) => d.data)
}

const getAttendanceReportMonthly = (
  body: BaseRequest<FilterAttendanceReport>
): Promise<AttendanceReportResponse> => {
  return axios
    .post(`${USER_MANAGEMENT_API_URL}${GET_ATTENDANCE_REPORT_MONTHLY_LIST}`, body)
    .then((d: AxiosResponse<AttendanceReportResponse>) => d.data)
}

export { getAttendanceReportDaily, getAttendanceReportMonthly }

