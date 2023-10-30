import {SalesPaymentChannelListOutlet} from './SalesPaymentChannelListOutlet'
import {SalesPaymentChannelListToolbar} from './SalesPaymentChannelListToolbar'

const SalesPaymentChannelListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <SalesPaymentChannelListOutlet />
      <div className='card-toolbar'>
        <SalesPaymentChannelListToolbar />
      </div>
    </div>
  )
}

export {SalesPaymentChannelListHeader}
