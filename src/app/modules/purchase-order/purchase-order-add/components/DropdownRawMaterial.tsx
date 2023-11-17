import {FilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {FilterRawMaterial} from '@/app/modules/raw-material/core/_models'
import {getRawMaterials} from '@/app/modules/raw-material/core/_requests'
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
  className?: string
  selectKey?: string
}

const DropdownRawMaterial: FC<Props> = ({currentValue, onValueChange, selectKey}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsOutlet = async (search: string, page: number) => {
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
          set_status_raw_material: false,
          status_raw_material: ['active', 'non-active'],
          set_category_id: false,
          category_id: [
            'c05c5020-abc3-4b79-afed-e0284bc0bb4c',
            'fdc3b61d-4da3-4d35-9e1a-154ea6565591',
          ],
        },
        limit: 10,
        page: 1,
        order: 'order_number',
        sort: 'ASC',
      } as BaseRequest<FilterRawMaterial>

      const resp = await getRawMaterials(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((x) => ({
            label: x.name,
            value: x.guid,
            unit_large_id: x.large_unit_id,
            unit_large_name: x.large_unit_name,
            conversion: x.conversion,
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
    const {options: responseOptions, hasMore} = await loadOptionsOutlet(q, page)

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
      selectKey={selectKey}
      key={'raw_material'}
      placeholder='Select Material'
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      className='min-w-250px'
      isClearable
    />
  )
}

export {DropdownRawMaterial}
