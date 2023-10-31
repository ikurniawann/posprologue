import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {FC, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'
import {FilterEmployee} from '../../employee/core/_models'
import {getEmployees} from '../../employee/core/_requests'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
}

const FilterDropdownEmployee: FC<Props> = ({currentValue, onValueChange}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsEmployees = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_fullname: search?.length > 0,
          set_guid: false,
          guid: '',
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
          job_id: '',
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
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterEmployee>

      const resp = await getEmployees(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((x) => ({label: x.fullname, value: x.guid})),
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
    const {options: responseOptions, hasMore} = await loadOptionsEmployees(q, page)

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
      placeholder='All Employee'
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      isClearable
    />
  )
}

export {FilterDropdownEmployee}
