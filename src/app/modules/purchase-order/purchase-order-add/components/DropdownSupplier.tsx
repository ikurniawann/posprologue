import {FilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FC, FocusEventHandler, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'
import {FilterPoSupplier} from '../../core/_models'
import {getSuppliers} from '../../core/_requests'

type Props = {
  currentValue?: OptionType | MultiValue<OptionType> | null
  onValueChange?: any
  className?: string
  onBlur?: FocusEventHandler<HTMLInputElement> | undefined
  isDisabled?: boolean
}

const DropdownSupplier: FC<Props> = ({currentValue, onValueChange, onBlur, isDisabled}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsSupplier = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_name: false,
          name: '',
          set_address: false,
          address: '',
          set_code_supplier: false,
          code_supplier: '',
          set_phone_number: false,
          phone_number: '',
        },
        limit: 10,
        page: 1,
        order: 'created_at',
        sort: 'ASC',
      } as BaseRequest<FilterPoSupplier>

      const resp = await getSuppliers(body)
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
    onValueChange(currentValue)
  }, [currentValue])

  return (
    <DropdownSelectAsyncPaginate
      key={'supplier'}
      placeholder='Select Supplier'
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      onBlur={onBlur}
      value={currentValue}
      isDisabled={isDisabled}
      className='min-w-300px'
      isClearable
    />
  )
}

export {DropdownSupplier}
