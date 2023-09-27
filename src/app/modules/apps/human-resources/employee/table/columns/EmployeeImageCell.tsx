/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC } from 'react'
import { toAbsoluteUrl } from '../../../../../../../_metronic/helpers'

type Props = {
  data: string
}

const EmployeeImageCell: FC<Props> = ({data}) => (
  <div className='d-flex align-items-center'>
    <div className='symbol symbol-circle symbol-50px overflow-hidden me-3'>
      <a href='#'>
        {data ? (
          <div className='symbol-label'>
            <img src={toAbsoluteUrl(`/media/avatars/${data}`)} alt={'No Photo'} className='w-100' />
          </div>
        ) : (
         <></>
        )}
      </a>
    </div>
  </div>
)

export { EmployeeImageCell }

