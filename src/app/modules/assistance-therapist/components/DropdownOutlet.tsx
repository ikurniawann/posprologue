import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { FilterOutlet } from '@/app/modules/outlet/core/_models'
import { getOutlets } from '@/app/modules/outlet/core/_requests'
import { FC, FocusEventHandler, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  onBlur: FocusEventHandler<HTMLInputElement>
  isValid?: boolean
  isDisabled?: boolean
  errorMessage?: string
  label?: string
  placeholder?: string
  key?: React.Key | null | undefined
}

const DropdownOutlet: FC<Props> = ({
  currentValue,
  onValueChange,
  onBlur,
  isValid = true,
  errorMessage,
  label,
  placeholder,
  key,
  isDisabled = false,
}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsOutlets = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterOutlet>

      const resp = await getOutlets(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((x) => ({label: x.name, value: x.guid})),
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
    <div className='col-12 mb-10'>
      <label htmlFor='category-select' className='required form-label'>
        {label}
      </label>
      <DropdownSelectAsyncPaginate
        key={key}
        placeholder={placeholder}
        loadOptions={loadOptions}
        value={currentValue}
        onBlur={onBlur}
        onChange={(newValues) => onValueChange(newValues)}
        isDisabled={isDisabled}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </div>
  )
}

export { DropdownOutlet }

