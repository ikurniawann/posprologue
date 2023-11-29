import {FC} from 'react'
import {Rating, RatingByOrder} from '../../../core/_models'

type Props = {
  order: Rating
  name: string
}

const RatingByOrderTherapistCell: FC<Props> = ({order, name}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>{order.pic_employee_name}</span>
    </div>
  )
}

export {RatingByOrderTherapistCell}
