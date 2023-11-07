import {Rating as RatingInput} from '@smastrom/react-rating'
import {FC} from 'react'
import {RatingByOrder} from '../../../core/_models'

type Props = {
  order: RatingByOrder
}

const RatingByOrderRatingCell: FC<Props> = ({order}) => {
  return (
    <div className='d-flex align-items-center min-w-150px'>
      <RatingInput style={{maxWidth: 125}} value={order.rating} readOnly />
    </div>
  )
}

export {RatingByOrderRatingCell}
