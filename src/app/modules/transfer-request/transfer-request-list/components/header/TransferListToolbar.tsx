import { KTIcon } from '@/_metronic/helpers'
import { Link } from 'react-router-dom'
import { TransferListFilter } from './TransferListFilter'

const TransferListToolbar = () => {
  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <TransferListFilter />
      <Link to='/raw-material/transfer/request/add'>
        <button type='button' className='btn btn-primary'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Request
        </button>
      </Link>
    </div>
  )
}

export { TransferListToolbar }

