import {Rating as RatingInput} from '@smastrom/react-rating'
import {FC} from 'react'
import {Rating} from '../../../core/_models'

type Props = {
  order: Rating
}

const RatingByOrderRatingCell: FC<Props> = ({order}) => {
  return (
    <div className='d-flex align-items-center min-w-150px'>
      <RatingInput style={{maxWidth: 125}} value={order.rating || 0} readOnly />
    </div>
  )
}

export {RatingByOrderRatingCell}
