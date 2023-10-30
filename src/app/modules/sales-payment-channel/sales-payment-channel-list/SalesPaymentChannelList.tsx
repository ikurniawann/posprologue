import {KTCard} from '@/_metronic/helpers'
import {FC} from 'react'
import {SalesPaymentChannelListHeader} from './components/header/SalesPaymentChannelListHeader'
import {SalesPaymentChannelProvider} from './core/RequestProvider'
import {SalesPaymentChannelTable} from './table/SalesPaymentChannelTable'

const SalesPaymentChannelList: FC = () => {
  return (
    <>
      <KTCard>
        <SalesPaymentChannelListHeader />
        <SalesPaymentChannelTable />
      </KTCard>
    </>
  )
}

const SalesPaymentChannelListWrapper = () => {
  return (
    <SalesPaymentChannelProvider>
      <SalesPaymentChannelList />
    </SalesPaymentChannelProvider>
  )
}

export {SalesPaymentChannelListWrapper}
