import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { FilterMasterData } from '@/app/core/master-data/_models'
import { getMasterDataDropdown } from '@/app/core/master-data/_requests'
import { FC, FocusEventHandler, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  onCreateOption: any
  onBlur?: FocusEventHandler<HTMLInputElement>
  isValid?: boolean
  isDisabled?: boolean
  errorMessage?: string
  label?: string
}

const DropdownTags: FC<Props> = ({
  currentValue,
  onValueChange,
  onCreateOption,
  onBlur,
  isValid = true,
  errorMessage,
  label,
  isDisabled = false,
}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsOutlets = async (search: string, page: number,) => {
    try {
      const body = {
        filter: {
          set_parent_id: false,
          parent_id: '',
          set_category: true,
          category: 'Journal Tag',
          set_value: search.length > 0,
          value: search,
        },
        limit: 10,
        page: page,
        order: 'created_at',
        sort: 'ASC',
      } as BaseRequest<FilterMasterData>

      const resp = await getMasterDataDropdown(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((item) => ({value: item.guid, label: item.value})),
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
      <label htmlFor='category-select' className='form-label'>
        {label}
      </label>
      <DropdownSelectAsyncPaginate
        key={'tags'}
        placeholder={`Select ${label}`}
        loadOptions={loadOptions}
        value={currentValue}
        // onBlur={onBlur}
        onChange={(newValues) => onValueChange(newValues)}
        isDisabled={isDisabled}
        // isMulti
        isCreatable
        onCreateOption={onCreateOption}
      />
      {/* {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>} */}
    </div>
  )
}

export { DropdownTags }

