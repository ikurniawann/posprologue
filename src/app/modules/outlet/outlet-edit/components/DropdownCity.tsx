import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FilterMasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {FC, FocusEventHandler, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'
import {useQueryRequest} from '../../core/QueryRequestProvider'
import { FilterCity } from '@/app/core/commons/city/_models'
import { getCity } from '@/app/core/commons/city/_requests'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  onBlur: FocusEventHandler<HTMLInputElement>
  isDisabled?: boolean
  key: any
}

const DropdownCity: FC<Props> = ({
  currentValue,
  onValueChange,
  onBlur,
  isDisabled = false,
  key,
}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)
  const {stateProvince} = useQueryRequest()

  const loadOptionsCity = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_provinsi_id: stateProvince.value ? true : false,
          provinsi_id: stateProvince.value,
          set_city_id: false,
          city_id: '',
          set_name: search.length > 0 ? true : false,
          name: search,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterCity>

      let resp: any = null
      if (body.filter?.set_provinsi_id) resp = await getCity(body)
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
      key={key}
      placeholder='Select City'
      loadOptions={loadOptions}
      value={currentValue}
      onBlur={onBlur}
      onChange={(newValues) => onValueChange(newValues)}
      isDisabled={isDisabled}
    />
  )
}

export {DropdownCity}
