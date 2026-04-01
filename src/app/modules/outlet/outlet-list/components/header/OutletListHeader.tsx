import {KTIcon} from '@/_metronic/helpers'
import {Link} from 'react-router-dom'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {OutletListExport} from './OutletListExport'
import {OutletListFilter} from './OutletListFilter'
import {OutletListSearchComponent} from './OutletListSearchComponent'

const OutletListHeader = () => {
  const {state} = useQueryRequest()

  return (
    <div className='card-header border-0 pt-6'>
      <div className='card-toolbar w-100 d-flex flex-wrap align-items-center gap-4 m-0'>
        <OutletListFilter />
        <OutletListSearchComponent />
        <div className='d-flex align-items-center gap-4 ms-auto'>
          <OutletListExport filter={state.filter!} />
          <Link to='/master-data/outlet/add' className='link-primary'>
            <button type='button' className='btn btn-primary'>
              <KTIcon iconName='plus' className='fs-2' />
              Add New
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export {OutletListHeader}

