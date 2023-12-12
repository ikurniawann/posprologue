import {SidebarListSearchComponent} from './SidebarListSearchComponent'
import {SidebarListToolbar} from './SidebarToolbar'

const SidebarHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <SidebarListSearchComponent />
      <div className='card-toolbar'>
        <SidebarListToolbar />
      </div>
    </div>
  )
}

export {SidebarHeader}
