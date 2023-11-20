import { FC } from 'react'
import { Transfer } from '../../../core/_models'

type Props = {
  data: Transfer
}

const TransferStatusCell: FC<Props> = ({data}) => {
  // return <div className='d-flex align-items-center'>{data?.status_transfer || '-'}</div>
  return (
    <div
      className={`d-flex align-items-center ${
        data?.status_transfer?.toLowerCase() === 'finished'
          ? 'text-success'
          : data?.status_transfer?.toLowerCase() === 'draft request'
          ? 'text-muted'
          : data?.status_transfer?.toLowerCase() === 'draft transfer'
          ? 'text-muted'
          : data?.status_transfer?.toLowerCase() === 'rejected'
          ? 'text-danger'
          : data?.status_transfer?.toLowerCase() === 'in process'
          ? 'text-primary'
          : 'text-body'
      }`}
    >
      {data?.status_transfer || '-'}
    </div>
  )
}

export { TransferStatusCell }

