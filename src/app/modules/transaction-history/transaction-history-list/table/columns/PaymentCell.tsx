import { FC } from 'react'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const PaymentCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>
        {' '}
        {data?.payment
          ? data?.payment.map((item) =>
              item.payment_channel_name ? item.payment_channel_name + ' ' : '-'
            )
          : '-'}
      </span>
      <span className='text-muted fst-italic'>
        {data?.payment
          ? data?.payment.map((item) =>
              item.payment_method_name
                ? item.payment_method_name.toLowerCase() !== 'cash'
                  ? item.payment_method_name + ' '
                  : ' '
                : ''
            )
          : ''}
      </span>
    </div>
  )
}

export { PaymentCell }

