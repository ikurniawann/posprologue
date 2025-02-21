import { KTIcon } from '@/_metronic/helpers'
import { useListView } from '../../../core/ListViewProvider'

const PrinterListToolbar = () => {


  const {setItemId, setItemIdForUpdate} = useListView()

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>

        <button type='button' className='btn btn-primary ms-5'
             onClick={() => {
              setItemId!('')
            }}>
          <KTIcon iconName='plus' className='fs-2' />
          Add Printer
        </button>
    </div>
  )
}

export { PrinterListToolbar }

