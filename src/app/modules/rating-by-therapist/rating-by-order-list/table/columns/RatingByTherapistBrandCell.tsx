import {FC} from 'react'
import {RatingByTherapist} from '../../../core/_models'

type Props = {
  order: RatingByTherapist
}

const RatingByTherapistBrandCell: FC<Props> = ({order}) => {
  return <div className='d-flex align-items-center min-w-125px'>{order?.outlet?.name || '-'}</div>
}

export {RatingByTherapistBrandCell}
