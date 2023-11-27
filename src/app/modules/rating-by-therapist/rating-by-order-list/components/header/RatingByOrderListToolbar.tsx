// import {useListView} from '../../../core/ListViewProvider'
import {RatingByOrderListFilter} from './RatingByOrderListFilter'

const RatingByOrderListToolbar = () => {
  //   const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <RatingByOrderListFilter />
    </div>
  )
}

export {RatingByOrderListToolbar}
