import {RatingByOrderListSearchComponent} from './RatingByOrderListSearchComponent'
import {RatingByOrderListToolbar} from './RatingByOrderListToolbar'

const RatingByOrderListHeader = () => {
  return (
    <div className='card-header border-0 pt-6'>
      <RatingByOrderListSearchComponent />
      <div className='card-toolbar'>
        <RatingByOrderListToolbar />
      </div>
    </div>
  )
}

export {RatingByOrderListHeader}
