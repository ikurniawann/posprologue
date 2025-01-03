import moment from 'moment'
import {FC} from 'react'
import {TransactionHistory} from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const OrderDateCell: FC<Props> = ({data}) => {
  return (
    // <div className='d-flex align-items-center'>
    //   {data.created_at ? moment(data.created_at).format('DD MMMM yyyy') : '-'}
    // </div>
    <div className='d-flex flex-column min-w-125px'>
      <span>{data.created_at ? moment(data.created_at).format('DD MMMM yyyy') : '-'}</span>
      <span className='text-muted fst-italic'>
        {data.created_at ? moment(data.created_at).format('HH:mm') : '-'}
      </span>
    </div>
  )
}

export {OrderDateCell}
