import { FC } from 'react'
import { Transfer } from '../../core/_models'

type Props = {
  data: Transfer
}

const FacilityCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.outlet_request_name || '-'}</div>
}

export { FacilityCell }

