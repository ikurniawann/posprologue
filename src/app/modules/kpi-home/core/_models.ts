import {BaseResponse} from '@/_metronic/helpers/crud-helper/base-list-response'
import moment from 'moment'

export type ReportKpiSummary = {
  summary_sales_achievement?: SummarySalesAchievement
  summary_treatment_achievement?: SummaryTreatmentAchievement
  summary_working_hour?: SummaryWorkingHour
  monthly_sales_and_treatment?: MonthlySalesAndTreatment[]
}

export type SummarySalesAchievement = {
  actual_sales?: number
  sales_target?: number
  completion_rate?: CompletionRate
}

export type CompletionRate = {
  origin?: number
  formatted?: string
}

export type SummaryTreatmentAchievement = {
  actual_treatment?: number
  treatment_target?: number
  completion_rate?: CompletionRate
}

export type SummaryWorkingHour = {
  actual_working_hour?: number
  target_working_hour?: number
  completion_rate?: CompletionRate
}

export type MonthlySalesAndTreatment = {
  month?: number
  month_value?: string
  year?: number
  actual_sales?: number
  sales_target?: number
  actual_treatment?: number
  treatment_target?: number
}

export type FilterReportKpiSummary = {
  set_employee_id?: boolean
  employee_id?: string
  set_outlet_id?: boolean
  outlet_id?: any[]
  set_month?: boolean
  month?: any[]
  set_year?: boolean
  year?: any
}

export const initialFilterReportKpiSummary: FilterReportKpiSummary = {
  set_employee_id: false,
  employee_id: '',
  set_outlet_id: false,
  outlet_id: [],
  set_month: false,
  month: [],
  set_year: false,
  year: '',
}

export interface KpiEmployee {
  id?: string
  full_name?: string
  nick_name?: string
  date_of_birth?: string
  job?: Job
  outlet?: Outlet
  area?: string
  city?: string
  region?: string
  actual_sales?: number
  target_sales?: number
  actual_treatment?: number
  target_treatment?: number
  percent_treatment?: number
}

export interface Job {
  nik: string
  job_id: string
  job_name: string
  join_date: string
  department_id: string
  department_name: string
}

export interface Outlet {
  brand_id: string
  sub_brand_id: string
  group_id: string
  outlet_id: string
  brand_name: string
  sub_brand_name: string
  group_name: string
  outlet_name: string
}

export interface FilterKpiEmployee {
  set_job_id?: boolean
  job_id?: any
  set_outlet_id?: boolean
  outlet_id?: any[]
  set_brand_id?: boolean
  brand_id?: any[]
  set_sub_brand_id?: boolean
  sub_brand_id?: any[]
  set_region_id?: boolean
  region_id?: any[]
  set_city_id?: boolean
  city_id?: any[]
  set_area?: boolean
  area?: any[]
  set_month?: boolean
  month?: any[]
  set_year?: boolean
  year?: any
  limit?: number
  page?: number
}

export type KpiEmployeeQueryResponse = BaseResponse<Array<KpiEmployee>>

export const initialFilter: FilterKpiEmployee = {
  set_job_id: false,
  job_id: '',
  set_outlet_id: false,
  outlet_id: [],
  set_brand_id: false,
  brand_id: [],
  set_sub_brand_id: false,
  sub_brand_id: [],
  set_region_id: false,
  region_id: [],
  set_city_id: false,
  city_id: [],
  set_area: false,
  area: [],
  set_month: true,
  month: [(moment().get('month') + 1).toString()],
  set_year: true,
  year: moment().get('year')?.toString(),
  limit: 10,
  page: 1,
}

export interface KpiRevenueStream {
  outlet_id: string
  outlet_name: string
  city_id: string
  city_name: string
  rating: number
  qty: number
  total_transaction: number
  total_transaction_value: number
}

export interface FilterKpiRevenueStream {
  set_employee_id?: boolean
  employee_id?: string
  set_job_id?: boolean
  job_id?: any
  set_outlet_id?: boolean
  outlet_id?: any[]
  set_brand_id?: boolean
  brand_id?: any[]
  set_sub_brand_id?: boolean
  sub_brand_id?: any[]
  set_region_id?: boolean
  region_id?: any[]
  set_city_id?: boolean
  city_id?: any[]
  set_area?: boolean
  area?: any[]
  set_month?: boolean
  month?: any[]
  set_year?: boolean
  year?: any
}

export const initialFilterRevenueStream: FilterKpiRevenueStream = {
  set_employee_id: false,
  employee_id: '',
  set_job_id: false,
  job_id: '',
  set_outlet_id: false,
  outlet_id: [],
  set_brand_id: false,
  brand_id: [],
  set_sub_brand_id: false,
  sub_brand_id: [],
  set_region_id: false,
  region_id: [],
  set_city_id: false,
  city_id: [],
  set_area: false,
  area: [],
  set_month: false,
  month: [],
  set_year: false,
  year: '',
}

export type KpiRevenueStreamQueryResponse = BaseResponse<Array<KpiRevenueStream>>
