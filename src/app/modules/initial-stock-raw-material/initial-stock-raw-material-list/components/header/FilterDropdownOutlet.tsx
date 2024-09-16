import {useAuth} from '@/app/modules/auth'
import {FilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FC, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'
import {useProductPrice} from '../../../core/PriceProvider'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilter} from '../../../core/_models'
import { initialFilterMappingOutletPic } from '@/app/modules/assistance-therapist/core/_models'
import { getMappingOutletPic } from '@/app/modules/mapping-outlet-pic/core/_requests'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

type Props = {
  currentValue?: OptionType | MultiValue<OptionType> | null
  onValueChange?: any
  className?: string
  isClearable?: boolean,
}

const FilterDropdownOutlet: FC<Props> = ({currentValue, onValueChange, isClearable = true}) => {
  const {selectedOutlet, setSelectedOutlet} = useProductPrice()
  const {updateState} = useQueryRequest()
  const {currentUser} = useAuth()
  const [filterDisabled, setFilterDisabled] = useState<boolean>(false)
  const [outlets, setOutlets] = useState<any[]>([])

  const loadOptionsOutlets = async () => {
    const body = {
      ...initialFilterMappingOutletPic,
      filter: {
        ...initialFilterMappingOutletPic.filter,
        set_employee_guid: true,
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
  }, [currentValue])

  return (
    <DropdownSelect
      key={'outlet'}
      placeholder='Select Outlet'
      options={outlets}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      className='min-w-300px'
      // isClearable={isClearable}
      isDisabled={filterDisabled}
      type='filled'
    />
  )
}

export {FilterDropdownOutlet}
