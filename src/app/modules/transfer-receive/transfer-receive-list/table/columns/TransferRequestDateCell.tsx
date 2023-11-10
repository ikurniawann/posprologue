import {FC} from 'react'
import {TransferDummy} from '../../../core/_models'

type Props = {
  data: TransferDummy
}

const TransferRequestDateCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-items-center'>{data?.request_date || '-'}</div>
}

export {TransferRequestDateCell}
