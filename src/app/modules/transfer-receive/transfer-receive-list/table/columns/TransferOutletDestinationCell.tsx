import {FC} from 'react'
import {TransferDummy} from '../../../core/_models'

type Props = {
  data: TransferDummy
}

const TransferOutletDestinationCell: FC<Props> = ({data}) => {
  return <div className='d-flex align-items-center'>{data?.outlet_destination || '-'}</div>
}

export {TransferOutletDestinationCell}
