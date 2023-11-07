import {FC} from 'react'
import {FormattedNumber} from 'react-intl'
import {RatingByOrder} from '../../../core/_models'

type Props = {
  order: RatingByOrder
}

const RatingByOrderTotalCell: FC<Props> = ({order}) => {
  return (
    <div className='d-flex align-items-center min-w-125px'>
      Rp <FormattedNumber value={order.total} />
    </div>
  )
}

export {RatingByOrderTotalCell}
