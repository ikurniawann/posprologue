import { KTIcon } from '@/_metronic/helpers'
import { Link } from 'react-router-dom'
import { ExpiringContractListFilter } from './ExpiringContractListFilter'

const ExpiringContractListToolbar = () => {

  return (
    <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
      <ExpiringContractListFilter />

      <Link to='/master-data/partnership-contract/add' className='link-primary'>
        <button type='button' className='btn btn-primary ms-5'>
          <KTIcon iconName='plus' className='fs-2' />
          Add Partnership Contract
        </button>
      </Link>
    </div>
  )
}

export { ExpiringContractListToolbar }

