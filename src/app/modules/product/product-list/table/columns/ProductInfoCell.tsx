/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import {FC} from 'react'
import {toAbsoluteUrl} from '../../../../../../_metronic/helpers'
import {Image} from '@/_metronic/partials/content/image/Image'
import {Product} from '../../../core/_models'

type Props = {
  product: Product
}

const ProductInfoCell: FC<Props> = ({product}) => (
  <div className='d-flex align-items-center'>
    <img
      src={product?.image_thumbnail_url || 'https://placehold.co/500'}
      className='rounded w-65px h-65px object-fit-cover'
      onError={({currentTarget}) => {
        currentTarget.onerror = null
        currentTarget.src = 'https://placehold.co/500'
      }}
    />
    {/* <Image
      src={product?.image_thumbnail_url}
      className='rounded w-65px h-65px object-fit-cover'
      placeholder='https://placehold.co/500'
      placeholderType='image/png'
    /> */}
  </div>
)

export {ProductInfoCell}
