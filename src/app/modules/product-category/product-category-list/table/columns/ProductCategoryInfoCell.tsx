/* eslint-disable jsx-a11y/anchor-is-valid */
import {Image} from '@/_metronic/partials/content/image/Image'
import {FC} from 'react'
import {ProductCategory} from '../../../core/_models'

type Props = {
  product: ProductCategory
}

const ProductCategoryInfoCell: FC<Props> = ({product}) => (
  <div className='d-flex align-items-center'>
    <Image
      src={product?.image_thumbnail_url}
      className='rounded w-65px h-65px object-fit-cover'
      placeholder='https://placehold.co/500'
      placeholderType='image/png'
    />
  </div>
)

export {ProductCategoryInfoCell}
