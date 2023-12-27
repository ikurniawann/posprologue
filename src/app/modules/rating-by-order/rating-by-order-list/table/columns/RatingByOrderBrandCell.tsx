import {FC} from 'react'
import {Rating} from '../../../core/_models'

type Props = {
  order: Rating
  name: string
}

const RatingByOrderBrandCell: FC<Props> = ({order, name}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>{order.outlet?.brand_name}</span>
    </div>
  )
}

export {RatingByOrderBrandCell}
