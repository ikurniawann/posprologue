import { useListView } from '../../core/ListViewProvider'
import { TransactionHistoryListSearchComponent } from './TransactionHistoryListSearchComponent'
import { TransactionHistoryListToolbar } from './TransactionHistoryListToolbar'

const TransactionHistoryListHeader = () => {
  const {selected} = useListView()
  return (
    <div className='card-header border-0 pt-6'>
      <TransactionHistoryListSearchComponent />
      {/* begin::Card toolbar */}
      <div className='card-toolbar'>
        {/* begin::Group actions */}
        {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
        {<TransactionHistoryListToolbar />}
        {/* end::Group actions */}
      </div>
      {/* end::Card toolbar */}
    </div>
  )
}

export { TransactionHistoryListHeader }
