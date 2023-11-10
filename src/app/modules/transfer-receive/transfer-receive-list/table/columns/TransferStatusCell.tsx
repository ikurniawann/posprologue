import {FC} from 'react'
import {TransferDummy} from '../../../core/_models'

type Props = {
  data: TransferDummy
}

const TransferStatusCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-items-center'>{data?.status || '-'}</div>
}

export {TransferStatusCell}
