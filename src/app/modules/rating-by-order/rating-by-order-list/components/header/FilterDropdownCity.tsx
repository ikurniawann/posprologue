import {FilterCity} from '@/app/core/commons/city/_models'
import {getCity} from '@/app/core/commons/city/_requests'
import {getProvince} from '@/app/core/commons/province/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FC, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'

type Props = {
  currentValue?: OptionType | MultiValue<OptionType> | null
  onValueChange?: any
  // TODO: change to use context
  province?: any
}

const FilterDropdownCity: FC<Props> = ({currentValue, onValueChange, province}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsCity = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_provinsi_id: province?.value ? true : false,
          provinsi_id: province?.value,
          set_city_id: false,
          city_id: '',
          set_name: search.length > 0 ? true : false,
          name: search,
        },
        page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterCity>

      const resp = await getCity(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((x) => ({label: x.name, value: x.city_id})),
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
    const {options: responseOptions, hasMore} = await loadOptionsCity(q, page)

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
      placeholder='Select City'
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      isClearable
      type='filled'
      cacheUniqs={[province]}
    />
  )
}

export {FilterDropdownCity}
