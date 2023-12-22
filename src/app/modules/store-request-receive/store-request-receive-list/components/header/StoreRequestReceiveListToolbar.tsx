import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
// import {useListView} from '../../../core/ListViewProvider'
import {StoreRequestReceiveListFilter} from './StoreRequestReceiveListFilter'

const StoreRequestReceiveListToolbar = () => {
  //   const {setItemIdForUpdate} = useListView()
  const openAddUserModal = () => {
    // setItemIdForUpdate(null)
  }

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <StoreRequestReceiveListFilter />
    </div>
  )
}

export {StoreRequestReceiveListToolbar}
