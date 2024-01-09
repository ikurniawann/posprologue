import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FilterCOA} from '@/app/core/accounting/coa/_model'
import {getCoaDropdown} from '@/app/core/accounting/coa/_requests'
import {FC, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  placeholder: string
  isDisabled: boolean
}

const FilterDropdownCoa: FC<Props> = ({currentValue, onValueChange, placeholder, isDisabled}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsOutlets = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_account_category_id: false,
          account_category_id: '',
          set_is_looked: false,
          is_looked: false,
          set_is_automation: false,
          is_automation: false,
          set_account_code: search.length > 0,
          account_code: search,
          set_account_name: search.length > 0,
          account_name: search,
          set_brand_id: false,
          brand_id: '',
        },
        limit: 10,
        page: page,
        order: 'created_at',
        sort: 'DESC',
      } as BaseRequest<FilterCOA>

      const resp = await getCoaDropdown(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options:
            data?.map((item) => ({
              value: item.id,
              label: '(' + item?.account_code + ') ' + item?.account_name?.en,
            })) || [],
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
      key={'coa'}
      placeholder={placeholder}
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      isClearable
      isDisabled={isDisabled}
    />
  )
}

export {FilterDropdownCoa}
