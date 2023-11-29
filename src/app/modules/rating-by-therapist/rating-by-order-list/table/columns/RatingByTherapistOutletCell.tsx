import {FC} from 'react'
import {RatingByTherapist} from '../../../core/_models'

type Props = {
  order: RatingByTherapist
  name: string
}

const RatingByTherapistOutletCell: FC<Props> = ({order, name}) => {
  return (
    <div className='d-flex flex-column min-w-200px'>
      <span>{order.outlet?.name}</span>
      <span className='text-muted'>Area: {order.outlet?.area}</span>
      <span className='text-muted'>Region: {order.outlet?.region_name}</span>
      <span className='text-muted'>City: {order.outlet?.city_name}</span>
    </div>
  )
}

export {RatingByTherapistOutletCell}
