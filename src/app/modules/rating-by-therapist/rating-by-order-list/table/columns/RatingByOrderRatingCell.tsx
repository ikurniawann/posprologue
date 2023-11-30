import {Rating as RatingInput} from '@smastrom/react-rating'
import {FC} from 'react'
import {RatingByTherapist} from '../../../core/_models'

type Props = {
  order: RatingByTherapist
}

const RatingByOrderRatingCell: FC<Props> = ({order}) => {
  return (
    <div className='d-flex align-items-center min-w-150px'>
      <RatingInput style={{maxWidth: 125}} value={order.avg_rating || 0} readOnly />
    </div>
  )
}

export {RatingByOrderRatingCell}
