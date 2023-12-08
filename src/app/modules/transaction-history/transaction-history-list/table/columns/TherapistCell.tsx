import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const TherapistCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.booking_data?.therapist_name || '-'}</div>
}

export { TherapistCell }

