import {ModifierBomListSearchComponent} from './ModifierBomListSearchComponent'
import {ModifierBomListToolbar} from './ModifierBomListToolbar'

const ModifierBomListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <ModifierBomListSearchComponent />
      <div className='card-toolbar'>
        <ModifierBomListToolbar />
      </div>
    </div>
  )
}

export {ModifierBomListHeader}
