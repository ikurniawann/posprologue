/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import {FC, PropsWithChildren} from 'react'
import {toAbsoluteUrl} from '../../../../../../_metronic/helpers'
import {Image} from '@/_metronic/partials/content/image/Image'
import { ReportByProductViewBy } from '@/app/modules/sales-by-product/sales-by-product-list/core/_models'
import { ReportByPaymentChannelViewBy } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/core/_models'
import { CellProps } from 'react-table'
import { useQueryRequest } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/core/QueryRequestProvider'

type Props = {
  tableProps: PropsWithChildren<CellProps<ReportByPaymentChannelViewBy>>
}

const SalesPaymentChannelViewByCell: FC<Props> = ({tableProps}) => {
  const {state} = useQueryRequest()
  const {view_by} = tableProps.data[tableProps.row.index]
  
  let content: any
  switch(state.view_by) {
    case "outlet":
      content = view_by.outlet_name
      break;
    case "brand":
      content = view_by.brand_name
      break;
    case "subbrand":
      content = view_by.sub_brand_name
      break;
    case "area":
      content = view_by.outlet_area
      break;
    case "region":
      content = view_by.region_name
      break;
    case "city":
      content = view_by.city_name
      break;
    default:
      content = view_by.outlet_name
      break;  
  }
  return (
    <>
      <div>{tableProps.row.index + 1}</div>
      <div className='w-200px'>{content}</div>
      <div className='w-150px ps-8'>{tableProps.data[tableProps.row.index].date}</div>
    </>
  )
}

export {SalesPaymentChannelViewByCell}
