import {FC} from 'react'
import {RatingByOrder} from '../../../core/_models'

type Props = {
  order: RatingByOrder
  name: string
}

const RatingByOrderCommonCell: FC<Props> = ({order, name}) => {
  return <div className='d-flex align-items-center min-w-125px'>{order?.[name] || '-'}</div>
}

export {RatingByOrderCommonCell}
