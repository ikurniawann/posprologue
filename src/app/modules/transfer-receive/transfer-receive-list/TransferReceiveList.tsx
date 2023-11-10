import {KTCard} from '@/_metronic/helpers'
import {TransferListHeader} from './components/header/TransferListHeader'
import {TransferTable} from './table/TransferTable'

const TransferReceiveList = () => {
  return (
    <>
      <KTCard>
        <TransferListHeader />
        <TransferTable />
      </KTCard>
    </>
  )
}

export {TransferReceiveList}
