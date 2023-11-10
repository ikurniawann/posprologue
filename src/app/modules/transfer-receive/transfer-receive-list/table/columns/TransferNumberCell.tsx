import {FC} from 'react'
import {TransferDummy} from '../../../core/_models'

type Props = {
  data: TransferDummy
}

const TransferNumberCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-data-center'>{data?.number || '-'}</div>
}

export {TransferNumberCell}
