/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import {FC} from 'react'
import {toAbsoluteUrl} from '../../../../../../_metronic/helpers'
import {Image} from '@/_metronic/partials/content/image/Image'
import {RawMaterial} from '../../../core/_models'

type Props = {
  raw_material: RawMaterial
}

const RawMaterialInfoCell: FC<Props> = ({raw_material}) => (
  <div className='d-flex align-items-center'>
    <img
      src={raw_material?.image_thumbnail || 'https://placehold.co/500'}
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

export {RawMaterialInfoCell}
