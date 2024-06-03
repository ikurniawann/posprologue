import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FC, FocusEventHandler, useEffect, useState} from 'react'
import {ActionMeta, SingleValue} from 'react-select'
import {Employee, FilterEmployee, FilterRawMaterial, RawMaterial} from '../../core/_models' // Ensure Supplier type is imported
import {getEmployees, getRawMaterials} from '../../core/_request'

type Props = {
  currentValue?: OptionType | SingleValue<OptionType> | null
  onValueChange?: (value: OptionType | SingleValue<OptionType> | null) => void
  className?: string
  onBlur?: FocusEventHandler<HTMLInputElement>
  isDisabled?: boolean
}

const DropdownRawMaterial: FC<Props> = ({currentValue, onValueChange, onBlur, isDisabled}) => {
  const [value, setValue] = useState<OptionType | SingleValue<OptionType> | null>(
    currentValue || null
  )

  const loadOptionsRaw = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_sku: false,
          sku: '',
          set_barcode: false,
          barcode: '',
          set_name: false,
          name: '',
          set_small_unit: false,
          small_unit: '',
          set_large_unit: false,
          large_unit: '',
          set_description: false,
          description: '',
          set_status_raw_material: true,
          status_raw_material: ['active'],
          set_category_id: false,
          category_id: [],
        },
        limit: 10,
        page,
        order: 'created_at',
        sort: 'ASC',
      } as BaseRequest<FilterRawMaterial>

      const resp = await getRawMaterials(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data.map((x: RawMaterial) => ({
            label: x.name || 'Unnamed',
            value: x.guid,
            other: x,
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

    return {
      options: responseOptions,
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
      placeholder='Select Raw Material'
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

export {DropdownRawMaterial}
