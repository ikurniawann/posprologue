import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { FilterJob } from '@/app/core/master-data/job/_models'
import { getJobDropdown } from '@/app/core/master-data/job/_requests'
import { FC, FocusEventHandler, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  onBlur: FocusEventHandler<HTMLInputElement>
  isDisabled?: boolean
}

const DropdownJob: FC<Props> = ({currentValue, onValueChange, onBlur, isDisabled = false}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsJobs = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_job_title: search.length > 0 ? true : false,
          job_title: search,
          set_department_id: false,
          department_id: '',
          set_job_level_id: false,
          job_level_id: '',
          set_status: false,
          status: '',
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterJob>

      const resp = await getJobDropdown(body)
      if (resp?.response?.data) {
        const {data} = resp.response

        return {
          options: data?.map((x) => ({label: x.job_title, value: x.guid})),
          hasMore: page < (resp?.response?.total_page || 0),
        }
      }

      return {options: [], hasMore: false, additional: page}
    } catch (error) {
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadOptionsJobs(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  useEffect(() => {
    onValueChange(currentValue)
  }, [currentValue])

  return (
    <DropdownSelectAsyncPaginate
      key={'job_title'}
      placeholder='Select Job Title'
      loadOptions={loadOptions}
      value={currentValue}
      onBlur={onBlur}
      onChange={(newValues) => onValueChange(newValues)}
      isDisabled={isDisabled}
    />
  )
}

export { DropdownJob }

