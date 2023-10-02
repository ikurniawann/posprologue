/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import {FC} from 'react'
import {toAbsoluteUrl} from '../../../../../../_metronic/helpers'
import {Product} from '../../core/_models'

type Props = {
  user: Product
}

const ProductInfoCell: FC<Props> = ({user}) => (
  <div className='d-flex align-items-center'>
    <img src={user.photo} className='rounded w-65px h-65px object-cover' />
  </div>
)

export {ProductInfoCell}
