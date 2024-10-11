import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {DropdownSelectAsyncPaginateBody} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginateBody'
import {useFormikContext} from 'formik'
import {FC, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'
import {FilterRawMaterialPriceHasMapping} from '../../core/_models'
import {getRawMaterialPriceHasMapping} from '../../core/_requests'
import {useParams} from 'react-router-dom'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  key?: any
  isClearable?: boolean
}

const DropdownRawMaterialPriceHasMapping: FC<Props> = ({
  currentValue,
  onValueChange,
  key,
  isClearable = true,
}) => {
  const {id} = useParams()
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const {values} = useFormikContext<any>()

  const loadOptionsEmployees = async (search: string, page: number) => {
    if (!Boolean(values?.outlet_destination?.value)) {
      return {
        options: [],
        hasMore: false,
      }
    }
    try {
      const body = {
        filter: {
          outlet_id: values?.outlet_destination?.value,
          set_has_price: false,
          has_price: false,
        },
        page: page,
        limit: 10,
        sort: 'DESC',
        order: 'created_at',
      } as BaseRequest<FilterRawMaterialPriceHasMapping>

      const resp = await getRawMaterialPriceHasMapping(body)
      if (resp?.response?.data) {
        const {data} = resp.response

        return {
          options: data?.map((x) => ({
            label: x.name,
            value: x.guid,
            category: x.category_data,
            large_unit_id: x.large_unit_id,
            large_unit_name: x.large_unit_name,
            small_unit_id: x.small_unit_id,
            small_unit_name: x.small_unit_name,
            type: '',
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
    const {options: responseOptions, hasMore} = await loadOptionsEmployees(q, page)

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
    <DropdownSelectAsyncPaginateBody
      selectKey={key}
      key={'raw_material'}
      placeholder='Select Material'
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      className='min-w-250px'
      isClearable={isClearable}
      cacheUniqs={[values?.outlet_destination]}
      isDisabled={Boolean(id)}
    />
  )
}

export {DropdownRawMaterialPriceHasMapping}
