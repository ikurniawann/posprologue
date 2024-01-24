import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const PaymentCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-data-center'>
      {data?.payment
        ? data?.payment.map((item) =>
            item.payment_channel_name ? item.payment_channel_name + ' ' : '-'
          )
        : '-'}
    </div>
  )
}

export { PaymentCell }

