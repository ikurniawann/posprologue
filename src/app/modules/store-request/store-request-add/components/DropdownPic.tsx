import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { OptionType } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import { DropdownSelectAsyncPaginateBody } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginateBody'
import { FilterEmployee } from '@/app/modules/human-resources/employee/core/_models'
import { getEmployees } from '@/app/modules/human-resources/employee/core/_requests'
import { useFormikContext } from 'formik'
import { FC, FocusEventHandler, useEffect, useState } from 'react'
import { MultiValue } from 'react-select'

type Props = {
  currentValue: OptionType | MultiValue<OptionType> | null
  onValueChange: any
  onBlur: FocusEventHandler<HTMLInputElement>
  isValid?: boolean
  isDisabled?: boolean
  errorMessage?: string
  label?: string
  placeholder?: string
  key?: any
}

const DropdownPic: FC<Props> = ({
  currentValue,
  onValueChange,
  onBlur,
  isValid = true,
  errorMessage,
  label,
  placeholder,
  key,
  isDisabled = false,
}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)
  const {values} = useFormikContext<any>()

  const loadOptionsPic = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_guid: false,
          guid: '',
          set_fullname: search?.length > 0,
          fullname: search,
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
          set_outlet_id: Boolean(values?.outlet_request && values?.outlet_request?.value),
          outlet_id: values?.outlet_request?.value,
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
    <div className='col-12 mb-10'>
      <label htmlFor='employee-select' className='form-label'>
        {label}
      </label>
      <DropdownSelectAsyncPaginateBody
        key={key}
        placeholder={`Select ${label}`}
        loadOptions={loadOptions}
        value={currentValue}
        onBlur={onBlur}
        onChange={(newValues) => onValueChange(newValues)}
        isDisabled={isDisabled}
        cacheUniqs={[values?.outlet_request || 'po-receive-pic']}
      />
      {!isValid && errorMessage && <span className='text-danger mt-2'>{errorMessage}</span>}
    </div>
  )
}

export { DropdownPic }

