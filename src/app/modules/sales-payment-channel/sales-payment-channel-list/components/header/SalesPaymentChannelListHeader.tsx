import { SalesPaymentChannelListFilter } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/components/header/SalesPaymentChannelListFilter'
import {SalesPaymentChannelListOutlet} from './SalesPaymentChannelListOutlet'
import {SalesPaymentChannelListToolbar} from './SalesPaymentChannelListToolbar'

const SalesPaymentChannelListHeader = () => {
  return (
    <div className='card-header border-0 pt-6 justify-content-end'>
      <SalesPaymentChannelListFilter />
    </div>
  )
}

export {SalesPaymentChannelListHeader}
