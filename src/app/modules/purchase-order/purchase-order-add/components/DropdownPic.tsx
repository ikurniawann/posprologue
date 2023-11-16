import {FilterEmployee} from '@/app/modules/human-resources/employee/core/_models'
import {getEmployees} from '@/app/modules/human-resources/employee/core/_requests'
import {FilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {
  DropdownSelectAsyncPaginate,
  OptionType,
} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {useFormikContext} from 'formik'
import {FC, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'

type Props = {
  currentValue?: OptionType | MultiValue<OptionType> | null
  onValueChange?: any
  className?: string
  isDisabled?: boolean
}

const DropdownPic: FC<Props> = ({currentValue, onValueChange, isDisabled}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)
  const {values} = useFormikContext<any>()

  const loadOptionsPic = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_guid: false,
          guid: '',
          set_fullname: false,
          fullname: '',
          set_nickname: false,
          nickname: '',
          set_gender: false,
          gender: 'Laki-laki',
          set_marital: false,
          marital: 'Kawin',
          set_education: false,
          education: 'SMA',
          set_join_date: false,
          join_date: '',
          set_nik: false,
          nik: '',
          set_id_card: false,
          id_card: '',
          set_email: false,
          email: '',
          set_phone_number: false,
          phone_number: '',
          set_job_id: false,
          job_id: '',
          set_department_id: false,
          department_id: '',
          set_group_id: false,
          group_id: '',
          set_brand_id: false,
          brand_id: '',
          set_status: false,
          status: '',
          set_outlet_id: true,
          outlet_id: values?.outlet?.value,
        },
        limit: 10,
        page,
        order: 'created_at',
        sort: 'DESC',
      } as BaseRequest<FilterEmployee>

      const resp = await getEmployees(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        return {
          options: data?.map((x) => ({label: x.fullname, value: x.guid})),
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
    const {options: responseOptions, hasMore} = await loadOptionsPic(q, page)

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
      key={'pic'}
      placeholder='Select PIC'
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      className='min-w-300px'
      isClearable
      isDisabled={isDisabled}
      cacheUniqs={[values?.outlet]}
    />
  )
}

export {DropdownPic}
