import { TransferListSearchComponent } from './TransferListSearchComponent'
import { TransferListToolbar } from './TransferListToolbar'

const TransferListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <TransferListSearchComponent />
      <div className='card-toolbar'>
        <TransferListToolbar />
      </div>
    </div>
  )
}

export { TransferListHeader }

