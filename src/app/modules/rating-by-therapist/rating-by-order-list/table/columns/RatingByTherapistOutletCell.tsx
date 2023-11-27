import {FC} from 'react'
import {RatingByOrder} from '../../../core/_models'

type Props = {
  order: RatingByOrder
  name: string
}

const RatingByTherapistOutletCell: FC<Props> = ({order, name}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>{order.outlet?.name}</span>
      <span className='text-muted'>Area: {order.area}</span>
      <span className='text-muted'>Region: {order.province}</span>
      <span className='text-muted'>City: Bandung</span>
    </div>
  )
}

export {RatingByTherapistOutletCell}
