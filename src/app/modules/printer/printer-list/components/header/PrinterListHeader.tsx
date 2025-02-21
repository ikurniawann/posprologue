import { PrinterListSearchComponent } from './PrinterListSearchComponent'
import { PrinterListToolbar } from './PrinterListToolbar'

const PrinterListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <PrinterListSearchComponent />
      <div className='card-toolbar'>
        <PrinterListToolbar />
      </div>
    </div>
  )
}

export { PrinterListHeader }

