import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { FilterCity } from '@/app/core/commons/city/_models'
import { getCity } from '@/app/core/commons/city/_requests'
import { FC, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  placeholder: string
  isDisabled: boolean
}

const FilterDropdownCity: FC<Props> = ({currentValue, onValueChange, placeholder, isDisabled}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsOutlets = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_provinsi_id: false,
          provinsi_id: '',
          set_city_id: false,
          city_id: '',
          set_name: search.length > 0,
          name: search,
        },
        limit: 10,
        page: page,
        order: 'created_at',
        sort: 'ASC',
      } as BaseRequest<FilterCity>

      const resp = await getCity(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((item) => ({value: item.city_id, label: item.name})),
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
      key={'city'}
      placeholder={placeholder}
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      isClearable
      isMulti
      isDisabled={isDisabled}
    />
  )
}

export { FilterDropdownCity }

