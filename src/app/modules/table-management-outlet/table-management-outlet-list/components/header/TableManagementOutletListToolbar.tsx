import { KTIcon } from '@/_metronic/helpers'
import { useListView } from '../../../core/ListViewProvider'
import { useParams } from 'react-router-dom'

const TableManagementOutletListToolbar = () => {


  const {setItemId, setOutletGuid, setItemIdForUpdate} = useListView()
    const {id} = useParams()

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>

        <button type='button' className='btn btn-primary ms-5'
             onClick={() => {
              setItemId!('')
              setItemIdForUpdate(0)
              setOutletGuid!(id || '')
            }}>
          <KTIcon iconName='plus' className='fs-2' />
          Add Table Outlet
        </button>
    </div>
  )
}

export { TableManagementOutletListToolbar }

