import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { initialFilterMappingOutletPic } from '@/app/modules/assistance-therapist/core/_models'
import { getMappingOutletPic } from '@/app/modules/mapping-outlet-pic/core/_requests'
import { FC, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'
import {useAuth} from '@/app/modules/auth'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  placeholder: string
  isDisabled: boolean,
}

const FilterDropdownOutlet: FC<Props> = ({
  currentValue,
  onValueChange,
  placeholder,
  isDisabled,
}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)
  const [outlets, setOutlets] = useState<any[]>([])
  const {currentUser} = useAuth()

  const loadOptionsOutlets = async () => {
      const body = {
        ...initialFilterMappingOutletPic,
        filter: {
          ...initialFilterMappingOutletPic.filter,
          set_employee_guid: Boolean(currentUser?.detail_data?.guid),
          employee_guid: currentUser?.detail_data?.guid
            ? currentUser?.detail_data?.guid
            : '',
        },
      }

      const resp = await getMappingOutletPic(body)
      if (resp?.response?.data) {
        const values = resp?.response?.data ? resp?.response?.data[0].outlet_data : []
        const results =  values?.map((x) => ({ label: x.name, value: x.guid }))
        setOutlets(results!)
      }else {
        setOutlets([])
      }
  }

  useEffect(() => {
    loadOptionsOutlets()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    onValueChange(currentValue)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentValue])

  return (
    <DropdownSelect
      key={'outlet'}
      placeholder={placeholder}
      options={outlets}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      isClearable
      isDisabled={isDisabled}
    />
  )
}

export { FilterDropdownOutlet }
