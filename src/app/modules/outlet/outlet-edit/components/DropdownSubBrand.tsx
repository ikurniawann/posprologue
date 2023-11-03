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

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  onBlur: FocusEventHandler<HTMLInputElement>
  isDisabled?: boolean
  key: any
}

const DropdownSubBrand: FC<Props> = ({
  currentValue,
  onValueChange,
  onBlur,
  isDisabled = false,
  key,
}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)
  const {stateBrand} = useQueryRequest()

  const loadOptionsSubBrands = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_parent_id: stateBrand.value ? true : false,
          parent_id: stateBrand.value,
          set_category: true,
          category: 'Sub Brand',
          set_value: search.length > 0 ? true : false,
          value: search,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterMasterData>

      let resp: any = null
      if (body.filter?.set_parent_id) resp = await getMasterDataDropdown(body)
      if (resp?.response?.data) {
        const {data} = resp.response

        return {
          options: data?.map((x) => ({label: x.value, value: x.guid})),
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
    const {options: responseOptions, hasMore} = await loadOptionsSubBrands(q, page)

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
      placeholder='Select Sub Brand'
      loadOptions={loadOptions}
      value={currentValue}
      onBlur={onBlur}
      onChange={(newValues) => onValueChange(newValues)}
      isDisabled={isDisabled}
    />
  )
}

export {DropdownSubBrand}
