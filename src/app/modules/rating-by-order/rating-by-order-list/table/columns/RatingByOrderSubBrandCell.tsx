import {FC} from 'react'
import {Rating} from '../../../core/_models'

type Props = {
  order: Rating
  name: string
}

const RatingByOrderSubBrandCell: FC<Props> = ({order, name}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>{order.outlet?.sub_brand_name}</span>
    </div>
  )
}

export {RatingByOrderSubBrandCell}
