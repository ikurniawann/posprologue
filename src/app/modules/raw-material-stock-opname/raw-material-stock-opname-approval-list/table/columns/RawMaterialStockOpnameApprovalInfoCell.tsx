/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import {FC} from 'react'
import {toAbsoluteUrl} from '../../../../../../_metronic/helpers'
import {Image} from '@/_metronic/partials/content/image/Image'
import {RawMaterialStockOpname} from '../../../core/_models'

type Props = {
  product: RawMaterialStockOpname
}

const RawMaterialStockOpnameApprovalInfoCell: FC<Props> = ({product}) => (
  <div className='d-flex align-items-center'>
    <Image
      src={product?.guid}
      className='rounded w-65px h-65px object-fit-cover'
      placeholder='https://placehold.co/500'
      placeholderType='image/png'
    />
  </div>
)

export {RawMaterialStockOpnameApprovalInfoCell}
