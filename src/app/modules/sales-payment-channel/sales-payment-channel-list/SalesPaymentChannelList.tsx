import {KTCard} from '@/_metronic/helpers'
import {FC} from 'react'
import {SalesPaymentChannelListHeader} from './components/header/SalesPaymentChannelListHeader'
import {SalesPaymentChannelProvider} from './core/RequestProvider'
import {SalesPaymentChannelTable} from './table/SalesPaymentChannelTable'
import { QueryRequestProvider } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/core/QueryRequestProvider'
import { QueryResponseProvider } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/core/QueryResponseProvider'
import { ListViewProvider } from '@/app/modules/sales-payment-channel/sales-payment-channel-list/core/ListViewProvider'

const SalesPaymentChannelList: FC = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <SalesPaymentChannelListHeader />
        <SalesPaymentChannelTable />
      </KTCard>
    </>
  )
}

const SalesPaymentChannelListWrapper = () => {
  return (
    <SalesPaymentChannelProvider>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <SalesPaymentChannelList />
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </SalesPaymentChannelProvider>
  )
}

export {SalesPaymentChannelListWrapper}
