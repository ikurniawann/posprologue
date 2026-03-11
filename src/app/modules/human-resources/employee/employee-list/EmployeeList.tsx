import {FC} from 'react'
import {KTCard, KTIcon} from '../../../../../_metronic/helpers'
import {ModalProvider} from '../../../order/core/_ModalProvider'
import {EmployeeListFilter} from './components/header/EmployeeListFilter'
import {EmployeeSearchComponent} from './components/header/EmployeeSearchComponent'
import {Link} from 'react-router-dom'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {EmployeeTable} from './table/EmployeeTable'
import {EmployeeListExport} from './components/header/EmployeeListExport'
import {useQueryRequest} from '../core/QueryRequestProvider'

const EmployeeListPage: FC = () => {
  const {state} = useQueryRequest()
  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0 pt-5'>
            <div className='card-toolbar w-100 d-flex flex-wrap align-items-center gap-2'>
              <EmployeeListFilter />
              <EmployeeSearchComponent />
              <div className='d-flex align-items-center gap-2 ms-auto'>
                <EmployeeListExport filter={state.filter!} />
                <Link to='/human-resources/employee/add' className='link-primary'>
                  <button type='button' className='btn btn-primary'>
                    <KTIcon iconName='plus' className='fs-2' />
                    Add New
                  </button>
                </Link>
              </div>
            </div>
          </div>
          <EmployeeTable />
        </KTCard>
      </ModalProvider>
    </>
  )
}

const EmployeeListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <EmployeeListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default EmployeeListWrapper
