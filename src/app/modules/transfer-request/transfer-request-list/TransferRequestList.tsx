import {KTCard} from '@/_metronic/helpers'
import {TransferListHeader} from './components/header/TransferListHeader'
import {TransferTable} from './table/TransferTable'

const TransferRequestList = () => {
  return (
    <>
      <KTCard>
        <TransferListHeader />
        <TransferTable />
      </KTCard>
    </>
  )
}

export {TransferRequestList}
