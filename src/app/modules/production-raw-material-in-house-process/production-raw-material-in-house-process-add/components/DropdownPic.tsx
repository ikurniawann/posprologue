import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FC, FocusEventHandler, useEffect, useState} from 'react'
import {ActionMeta, SingleValue} from 'react-select'
import {Employee, FilterEmployee} from '../../core/_models' // Ensure Supplier type is imported
import {getEmployees} from '../../core/_request'

type Props = {
  currentValue?: OptionType | SingleValue<OptionType> | null
  onValueChange?: (value: OptionType | SingleValue<OptionType> | null) => void
  className?: string
  onBlur?: FocusEventHandler<HTMLInputElement>
  isDisabled?: boolean
}

const DropdownPic: FC<Props> = ({currentValue, onValueChange, onBlur, isDisabled}) => {
  const [value, setValue] = useState<OptionType | SingleValue<OptionType> | null>(
    currentValue || null
  )

  const loadOptionsSupplier = async (search: string, page: number) => {
    try {
      const body: BaseRequest<FilterEmployee> = {
        filter: {
          set_guid: false,
          guid: '',
          set_fullname: false,
          fullname: '',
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
        limit: 10,
        page,
        order: 'created_at',
        sort: 'ASC',
      }

      const resp = await getEmployees(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data.map((x: Employee) => ({label: x.fullname || 'Unnamed', value: x.guid})),
          hasMore: page < (resp?.response?.total_page || 0),
        }
      }

      return {options: [], hasMore: false}
    } catch (error) {
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptions = async (q: string, _: unknown, additional: {page: number} = {page: 1}) => {
    const {page} = additional
    const {options: responseOptions, hasMore} = await loadOptionsSupplier(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  useEffect(() => {
    if (currentValue !== value) {
      setValue(currentValue ?? null)
    }
  }, [currentValue])

  return (
    <DropdownSelectAsyncPaginate
      key='supplier'
      placeholder='Select Supplier'
      loadOptions={loadOptions}
      onChange={(newValue: unknown, actionMeta: ActionMeta<unknown>) => {
        const selectedValue = newValue as OptionType | SingleValue<OptionType> | null
        setValue(selectedValue)
        if (onValueChange) {
          onValueChange(selectedValue)
        }
      }}
      onBlur={onBlur}
      value={value}
      isDisabled={isDisabled}
      className='min-w-300px'
      isClearable
    />
  )
}

export {DropdownPic}
