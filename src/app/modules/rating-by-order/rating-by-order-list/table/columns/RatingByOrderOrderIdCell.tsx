import {FC} from 'react'
import {Rating} from '../../../core/_models'

type Props = {
  order: Rating
  name: string
}

const RatingByOrderOrderIdCell: FC<Props> = ({order, name}) => {
  return (
    <div className='d-flex align-items-center min-w-125px'>
      {order?.book_order?.transaction_number || ''}
    </div>
  )
}

export {RatingByOrderOrderIdCell}
