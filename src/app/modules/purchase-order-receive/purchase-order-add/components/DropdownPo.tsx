import {FilterEmployee} from '@/app/modules/human-resources/employee/core/_models'
import {getEmployees} from '@/app/modules/human-resources/employee/core/_requests'
import {FilterPurchaseOrder} from '@/app/modules/purchase-order/core/_models'
import {getPurchaseOrders} from '@/app/modules/purchase-order/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {DropdownSelectAsyncPaginateBody} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginateBody'
import {useFormikContext} from 'formik'
import {FC, useEffect, useState} from 'react'
import {MultiValue} from 'react-select'

type Props = {
  currentValue?: OptionType | MultiValue<OptionType> | null
  onValueChange?: any
  className?: string
  isDisabled?: boolean
}

const DropdownPo: FC<Props> = ({currentValue, onValueChange, isDisabled}) => {
  const [_, onChange] = useState<OptionType | MultiValue<OptionType> | null>(currentValue || null)
  const {values} = useFormikContext<any>()

  const loadOptionsPo = async (search: string, page: number) => {
    try {
      const body = {
        filter: {
          set_po_number: false,
          po_number: '',
          set_outlet_id: true,
          outlet_id: values?.outlet?.value,
          set_supplier_id: true,
          supplier_id: values?.supplier?.value,
          set_pic_id: true,
          pic_id: values?.pic?.value,
          set_due_date_receive: false,
          due_date_receive_from: null, // Format : yyyy-mm-ddThh:mm:ssZ
          due_date_receive_to: null, // Format : yyyy-mm-ddThh:mm:ssZ
          set_po_status: false,
          status: [], // LoV : {"draft","waiting for approval","approved","in process", "finished"}
          set_has_outstanding_quantity: false,
          has_outstanding_quantity: false,
          set_remarks: false,
          remarks: '',
          set_po_date: false,
          po_date_from: null, // Format : yyyy-mm-ddThh:mm:ssZ
          po_date_to: null, // Format : yyyy-mm-ddThh:mm:ssZ
        },
        limit: 10,
        page: 1,
        order: 'created_at',
        sort: 'DESC',
      } as BaseRequest<FilterPurchaseOrder>

      const resp = await getPurchaseOrders(body)
      if (resp?.response?.data) {
        const {data} = resp.response
        console.log({data})
        return {
          options: data?.map((x) => ({label: x.po_number, value: x.guid, data: x})),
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
    const {options: responseOptions, hasMore} = await loadOptionsPo(q, page)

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
      key={'po_number'}
      placeholder='PO Number'
      loadOptions={loadOptions}
      onChange={(newValues) => onValueChange(newValues)}
      value={currentValue}
      className='min-w-300px'
      isClearable
      isDisabled={isDisabled}
      cacheUniqs={[values?.outlet, values?.supplier, values?.pic]}
    />
  )
}

export {DropdownPo}
