import { OutletListSearchComponent } from './OutletListSearchComponent'
import { OutletListToolbar } from './OutletListToolbar'

const OutletListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <OutletListSearchComponent />
      {/* <div className='card-toolbar'>
        <OutletListToolbar />
      </div> */}
    </div>
  )
}

export { OutletListHeader }

