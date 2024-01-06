import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { FilterCOACategory } from '@/app/core/accounting/coa-category/_model'
import { getCoaCategoryDropdown } from '@/app/core/accounting/coa-category/_requests'
import { FC, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  placeholder: string
  isDisabled: boolean
}

const DropdownCategory: FC<Props> = ({currentValue, onValueChange, placeholder, isDisabled}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsOutlets = async (search: string, page: number) => {
    try {
      // const body = {
      //   filter: {
      //     name: search,
      //     set_name: search?.length > 0,
      //   },
      //   page: page,
      //   limit: 10,
      //   sort: 'ASC',
      //   order: 'name',
      // } as BaseRequest<FilterOutlet>
      const body = {
        filter: {
          set_is_child_category: false,
          is_child_category: false,
          set_order_point: false,
          order_point: '',
          set_category_name: search.length > 0,
          category_name: search,
          set_normal_balance: false,
          normal_balance: 1, // 1 = DEBET, 2 = CREDIT
          set_assets_liabilities: false,
          assets_liabilities: 1, // 1 AKTIVA, 2 = PASIVA
        },
        limit: 50,
        page: 1,
        order: 'created_at',
        sort: 'DESC',
      } as BaseRequest<FilterCOACategory>

      const resp = await getCoaCategoryDropdown(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((item) => ({
            value: item.id,
            label: item.category_name?.en!,
            order_point: item.order_point,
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
      key={'category'}
      placeholder={placeholder}
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      isClearable
      isDisabled={isDisabled}
    />
  )
}

export { DropdownCategory }

