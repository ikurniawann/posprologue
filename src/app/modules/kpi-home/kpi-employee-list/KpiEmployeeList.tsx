import {FC} from 'react'
import {KTCard, KTIcon} from '../../../../_metronic/helpers'
import {PageTitle} from '../../../../_metronic/layout/core'
import {EmployeeListFilter} from './components/header/EmployeeListFilter'
import {EmployeeSearchComponent} from './components/header/EmployeeSearchComponent'
import {Link} from 'react-router-dom'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {EmployeeTable} from './table/EmployeeTable'

const KpiEmployeeListPage: FC = () => {
  return (
    <>
      <KTCard className='py-4 shadow-wit-2'>
        <div className='card-header border-0 justify-content-end'>
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {<EmployeeListFilter />}
            {/* end::Group actions */}
            {/* begin::Add user */}
            {/* end::Add user */}
          </div>
          {/* end::Card toolbar */}
        </div>
        <EmployeeTable />
      </KTCard>
    </>
  )
}

const KpiEmployeeListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <KpiEmployeeListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default KpiEmployeeListWrapper
