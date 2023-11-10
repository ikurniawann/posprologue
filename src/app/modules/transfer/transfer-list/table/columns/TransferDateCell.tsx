import {FC} from 'react'
import {TransferDummy} from '../../../core/_models'

type Props = {
  data: TransferDummy
}

const TransferDateCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-items-center'>{data?.transfer_date || '-'}</div>
}

export {TransferDateCell}
