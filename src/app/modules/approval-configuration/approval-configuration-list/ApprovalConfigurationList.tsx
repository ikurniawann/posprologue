import {FC} from 'react'
import {Link} from 'react-router-dom'
import {KTCard, KTIcon} from '../../../../_metronic/helpers'
import {PageTitle} from '../../../../_metronic/layout/core'
import {ModalProvider} from '../../order/core/_ModalProvider'
import {ApprovalConfigurationListFilter} from './components/header/ApprovalConfigurationListFilter'
import {ApprovalConfigurationSearchComponent} from './components/header/ApprovalConfigurationSearchComponent'
import {ApprovalConfigurationTable} from './table/ApprovalConfigurationTable'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'

const ApprovalConfigurationListPage: FC = () => {
  return (
    <>
      <ModalProvider>
        <KTCard className='py-4 shadow-wit-2'>
          <div className='card-header border-0'>
            <ApprovalConfigurationSearchComponent />
            {/* begin::Card toolbar */}
            <div className='card-toolbar'></div>
            {/* end::Card toolbar */}
          </div>
          <ApprovalConfigurationTable />
        </KTCard>
      </ModalProvider>
    </>
  )
}

const ApprovalConfigurationListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <ApprovalConfigurationListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default ApprovalConfigurationListWrapper
