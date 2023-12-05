import { FC } from 'react'
import { Transfer } from '../../core/_models'

type Props = {
  data: Transfer
}

const TypeCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.remark || '-'}</div>
}

export { TypeCell }

