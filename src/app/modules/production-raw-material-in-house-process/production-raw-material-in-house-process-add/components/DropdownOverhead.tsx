import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FilterMasterData, MasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {FC, FocusEventHandler, useEffect, useState} from 'react'
import {ActionMeta, SingleValue} from 'react-select'
import {Overhead} from '../../core/_models'

type Props = {
  currentValue?: OptionType | SingleValue<OptionType> | null
  onValueChange?: (value: OptionType | SingleValue<OptionType> | null) => void
  className?: string
  onBlur?: FocusEventHandler<HTMLInputElement>
  isDisabled?: boolean
  overHeadFilter: Overhead[]
}

const DropdownOverhead: FC<Props> = ({
  currentValue,
  onValueChange,
  onBlur,
  isDisabled,
  overHeadFilter,
}) => {
  const [value, setValue] = useState<OptionType | SingleValue<OptionType> | null>(
    currentValue || null
  )

  const loadOptionsRaw = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_parent_id: false,
          parent_id: '',
          set_category: true,
          category: 'Production Overhead',
          set_value: false,
          value: '',
        },
        limit: 10,
        page: 1,
        order: 'created_at',
        sort: 'ASC',
      } as BaseRequest<FilterMasterData>

      const resp = await getMasterDataDropdown(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data.map((x: MasterData) => ({
            label: x.value || 'Unnamed',
            value: x.guid,
          })),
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
    const {options: responseOptions, hasMore} = await loadOptionsRaw(q, page)

    // Filter out the already selected overhead
    const filteredOptions = responseOptions.filter((option: OptionType) => {
      if (overHeadFilter) {
        const filteredOverhead = !overHeadFilter.map((x) => x.overhead_id).includes(option.value)
        return filteredOverhead
      } else {
        return responseOptions
      }
    })

    return {
      options: filteredOptions,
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
      placeholder='Select Overhead'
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

export {DropdownOverhead}
