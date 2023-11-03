import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { FilterPartnerOrganization } from '@/app/modules/outlet/core/_models'
import { getPartnerOrganizations } from '@/app/modules/outlet/core/_requests'
import { FC, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
}

const FilterDropdownPartnerOrganization: FC<Props> = ({currentValue, onValueChange}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)

  const loadOptionsPartnerOrganizations = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          name: search,
          set_name: search?.length > 0,
          set_organization_name: false,
          organization_name: '',
          set_phone_number: false,
          phone_number: '',
          set_email: false,
          email: '',
          set_brand_cluster: false,
          brand_cluster: '',
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterPartnerOrganization>

      const resp = await getPartnerOrganizations(body)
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
    const {options: responseOptions, hasMore} = await loadOptionsPartnerOrganizations(q, page)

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
      key={'partner_organization'}
      placeholder='Select Partner Organization'
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      isClearable
    />
  )
}

export { FilterDropdownPartnerOrganization }

