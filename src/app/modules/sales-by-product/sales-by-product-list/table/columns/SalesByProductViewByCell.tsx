/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import {FC} from 'react'
import {toAbsoluteUrl} from '../../../../../../_metronic/helpers'
import {Image} from '@/_metronic/partials/content/image/Image'
import { ReportByProductViewBy } from '@/app/modules/sales-by-product/sales-by-product-list/core/_models'
import { useQueryRequest } from '@/app/modules/sales-by-product/sales-by-product-list/core/QueryRequestProvider'

type Props = {
  viewBy: ReportByProductViewBy
}

const SalesByProductViewByCell: FC<Props> = ({viewBy}) => {
  const {state} = useQueryRequest()
  // console.log(viewBy)
  let content: any
  switch(state.view_by) {
    case "outlet":
      content = (
        <div
          className='d-flex flex-column'
        >
          <span>{viewBy.outlet_name}</span>
          <span className='text-muted'>Area: {viewBy.outlet_area}</span>
          <span className='text-muted'>Region: {viewBy.region_name}</span>
          <span className='text-muted'>City: {viewBy.city_name}</span>
        </div> 
      )
    break;
    case "brand":
      content = (
        <div
          className='d-flex flex-column'
        >
          <span>{viewBy.brand_name}</span>
        </div> 
      )
    break;
    case "subbrand":
      content = (
        <div
          className='d-flex flex-column'
        >
          <span>{viewBy.sub_brand_name}</span>
          <span className='text-muted'>Brand: {viewBy.brand_name}</span>
        </div> 
      )
    break;
    case "area":
      content = (
        <div
          className='d-flex flex-column'
        >
          <span>{viewBy.outlet_area}</span>
        </div> 
      )
    break;
    case "region":
      content = (
        <div
          className='d-flex flex-column'
        >
          <span>{viewBy.region_name}</span>
        </div> 
      )
    break;
    case "city":
      content = (
        <div
          className='d-flex flex-column'
        >
          <span>{viewBy.city_name}</span>
          <span className='text-muted'>Region: {viewBy.region_name}</span>
        </div> 
      )
    break;
    default:
      content = (
        <div
          className='d-flex flex-column'
        >
          <span>{viewBy.outlet_name}</span>
          <span className='text-muted'>Area: {viewBy.outlet_area}</span>
          <span className='text-muted'>Region: {viewBy.region_name}</span>
          <span className='text-muted'>City: {viewBy.city_name}</span>
        </div> 
      )
    break;
  }
  return content
}

export {SalesByProductViewByCell}
