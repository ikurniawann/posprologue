import {FilterProductCategory} from '@/app/modules/product-category/core/_models'
import {getProductCategories} from '@/app/modules/product-category/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FC, FocusEventHandler, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  onBlur: FocusEventHandler<HTMLInputElement>
  isValid?: boolean
  errorMessage?: string
  readOnly?: boolean
}

const ProductCategory: FC<Props> = ({
  currentValue,
  onValueChange,
  onBlur,
  isValid = true,
  errorMessage,
  readOnly = false,
}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsCategories = async (search: string, page: number) => {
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
      } as BaseRequest<FilterProductCategory>

      const resp = await getProductCategories(body)
      if (resp?.response?.code === '00') {
        const {data} = resp.response
        return {
          options: data?.map((x) => ({label: x.name, value: x.id})),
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
    const {options: responseOptions, hasMore} = await loadOptionsCategories(q, page)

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
    <div className='col-6 mb-10'>
      <label htmlFor='category-select' className='required form-label'>
        Category
      </label>
      <DropdownSelectAsyncPaginate
        key={'product-category'}
        placeholder='Select Category'
        loadOptions={loadOptions}
        value={currentValue}
        onBlur={onBlur}
        onChange={(newValues) => onValueChange(newValues)}
        isDisabled={readOnly}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </div>
  )
}

export {ProductCategory}
