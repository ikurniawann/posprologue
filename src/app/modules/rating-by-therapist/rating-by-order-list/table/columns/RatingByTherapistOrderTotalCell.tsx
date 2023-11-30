import {formatRupiah} from '@/app/utils'
import {FC} from 'react'
import {RatingByTherapist} from '../../../core/_models'

type Props = {
  order: RatingByTherapist
}

const RatingByTherapistOrderTotalCell: FC<Props> = ({order}) => {
  return (
    <div className='d-flex align-items-center min-w-125px'>
      Rp. {formatRupiah(order?.total_grandtotal || 0)}
    </div>
  )
}

export {RatingByTherapistOrderTotalCell}
