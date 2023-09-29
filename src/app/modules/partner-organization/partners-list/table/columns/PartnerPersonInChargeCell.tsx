/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import { FC } from 'react'
import { User } from '../../core/_models'

type Props = {
  user: User
}

const PartnerPersonInChargeCell: FC<Props> = ({ user }) => (
  <div className='d-flex align-items-center'>
    <div className='d-flex flex-column'>
      <span className='text-gray-800 mb-1'>
        {user.name}
      </span>
      <span>{user.role}</span>
    </div>
  </div>
)

export { PartnerPersonInChargeCell }
