import moment from 'moment'
import {FC} from 'react'
import {RatingByOrder} from '../../../core/_models'

type Props = {
  order: RatingByOrder
}

const RatingByOrderOrderDateCell: FC<Props> = ({order}) => {
  return (
    <div className='d-flex align-items-center min-w-150px'>{moment().format('DD MMMM yyyy')}</div>
  )
}

export {RatingByOrderOrderDateCell}
