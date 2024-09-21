import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {initialFilterMappingOutletPic} from '@/app/modules/assistance-therapist/core/_models'
import {ProfileModel} from '@/app/modules/auth/core/_models'
import {OutletDatum} from '@/app/modules/mapping-outlet-pic/core/_models'
import {getMappingOutletPic} from '@/app/modules/mapping-outlet-pic/core/_requests'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {FC, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'
import {FilterOutlet, initialFilterOutlet} from '@/app/modules/outlet/core/_models'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  placeholder: string
  isDisabled: boolean
  currentUser: ProfileModel
}

const FilterDropdownOutlet: FC<Props> = ({
  currentValue,
  onValueChange,
  placeholder,
  isDisabled,
  currentUser,
}) => {
  const fetchOutlets = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...initialFilterOutlet.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterOutlet>

      const res = await getOutlets(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return {
        options: options,
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await fetchOutlets(q, page)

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
      className='min-w-250px me-5'
      key={'outlets'}
      loadOptions={loadOptions}
      value={currentValue}
      onChange={(newValue) => onValueChange(newValue)}
      placeholder={placeholder}
      isDisabled={isDisabled}
    />
  )
}

export {FilterDropdownOutlet}
