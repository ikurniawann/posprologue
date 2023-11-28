import {FC} from 'react'
import {Rating, RatingByOrder} from '../../../core/_models'

type Props = {
  order: Rating
  name: string
}

const RatingByOrderOutletCell: FC<Props> = ({order, name}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>{order.outlet?.name}</span>
      <span className='text-muted'>Area: {order.outlet?.area}</span>
      <span className='text-muted'>Region: {order.outlet?.region_name}</span>
      <span className='text-muted'>City: {order.outlet?.city_name}</span>
    </div>
  )
}

export {RatingByOrderOutletCell}
