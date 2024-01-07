import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { getEmployeeDropdown } from '@/app/core/employee/_requests'
import { FC, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'
import { FilterEmployee } from '../../human-resources/employee/core/_models'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null | any
  onValueChange: any
  placeholder: string
  isDisabled: boolean
}

const DropdownEmployee: FC<Props> = ({currentValue, onValueChange, placeholder, isDisabled}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsOutlets = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_guid: false,
          guid: '',
          set_fullname: search?.length > 0,
          fullname: search,
          set_nickname: false,
          nickname: '',
          set_gender: false,
          gender: 'Laki-laki',
          set_marital: false,
          marital: 'Kawin',
          set_education: false,
          education: 'SMA',
          set_join_date: false,
          join_date: '',
          set_nik: false,
          nik: '',
          set_id_card: false,
          id_card: '',
          set_email: false,
          email: '',
          set_phone_number: false,
          phone_number: '',
          set_job_id: false,
          job_id: [],
          set_department_id: false,
          department_id: '',
          set_group_id: false,
          group_id: '',
          set_brand_id: false,
          brand_id: '',
          set_status: false,
          status: '',
          set_outlet_id: false,
          outlet_id: '',
        },
        page: page,
        limit: 10,
        sort: 'DESC',
        order: 'created_at',
      } as BaseRequest<FilterEmployee>

      const resp = await getEmployeeDropdown(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((item) => ({
            value: item.guid,
            label: item.fullname,
          })),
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
    const {options: responseOptions, hasMore} = await loadOptionsOutlets(q, page)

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
      key={'employee'}
      placeholder={placeholder}
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      isClearable
      isDisabled={isDisabled}
    />
  )
}

export { DropdownEmployee }

