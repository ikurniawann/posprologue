import moment from 'moment'
import {FC} from 'react'
import {Rating, RatingByOrder} from '../../../core/_models'

type Props = {
  order: Rating
}

const RatingByOrderOrderDateCell: FC<Props> = ({order}) => {
  return (
    <div className='d-flex align-items-center min-w-150px'>
      {moment(order.book_order?.booking_date).format('DD MMMM yyyy')}
    </div>
  )
}

export {RatingByOrderOrderDateCell}
