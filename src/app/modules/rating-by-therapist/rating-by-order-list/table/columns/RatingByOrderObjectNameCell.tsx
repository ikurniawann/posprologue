import {FC} from 'react'
import {RatingByTherapist} from '../../../core/_models'

type Props = {
  order: RatingByTherapist
  name: string
}

const RatingByOrderObjectNameCell: FC<Props> = ({order, name}) => {
  return <div className='d-flex align-items-center min-w-125px'>{order?.[name]?.name || '-'}</div>
}

export {RatingByOrderObjectNameCell}
