import {FC} from 'react'
import {FormattedNumber} from 'react-intl'
import {Rating} from '../../../core/_models'

type Props = {
  order: Rating
}

const RatingByOrderTotalCell: FC<Props> = ({order}) => {
  return (
    <div className='d-flex align-items-center min-w-125px'>
      Rp <FormattedNumber value={order?.book_order?.subtotal || 0} />
    </div>
  )
}

export {RatingByOrderTotalCell}
