import { useListView } from '../../core/ListViewProvider'
import { ClosingShiftHistoryListSearchComponent } from './ClosingShiftHistoryListSearchComponent'
import { ClosingShiftHistoryListToolbar } from './ClosingShiftHistoryListToolbar'

const ClosingShiftHistoryListHeader = () => {
  const {selected} = useListView()
  return (
    <div className='card-header border-0 pt-6'>
      {/* <ClosingShiftHistoryListSearchComponent /> */} 
      {/* begin::Card toolbar */}
      <div className='card-toolbar'>
        {/* begin::Group actions */}
        {/* {selected.length > 0 ? <ClosingShiftHistoryListGrouping /> : <ClosingShiftHistoryListToolbar />} */}
        {<ClosingShiftHistoryListToolbar />}
        {/* end::Group actions */}
      </div>
      {/* end::Card toolbar */}
    </div>
  )
}

export { ClosingShiftHistoryListHeader }
