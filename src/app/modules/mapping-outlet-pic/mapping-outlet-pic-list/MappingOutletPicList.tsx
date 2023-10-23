import { FC } from 'react'
import { Link } from 'react-router-dom'
import { KTCard, KTIcon } from '../../../../_metronic/helpers'
import { PageTitle } from '../../../../_metronic/layout/core'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { MappingOutletPicListFilter } from './components/header/MappingOutletPicListFilter'
import { MappingOutletPicSearchComponent } from './components/header/MappingOutletPicSearchComponent'
import { MappingOutletPicTable } from './table/MappingOutletPicTable'
import { ListViewProvider, useListView } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { MappingOutletPicEditModalForm } from '../mapping-outlet-pic-modal/MappingOutletPicEditModalForm'
import { MappingOutletPicEditModal } from '../mapping-outlet-pic-modal/MappingOutletPicModal'

const MappingOutletPicListPage: FC = () => {

  const { itemIdForUpdate, setItemIdForUpdate } = useListView()

  return (
    <>
      <KTCard className='py-4'>
        <div className='card-header border-0'>
          <MappingOutletPicSearchComponent />
          {/* begin::Card toolbar */}
          <div className='card-toolbar'>
            {/* begin::Group actions */}
            {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
            {<MappingOutletPicListFilter />}
            {/* end::Group actions */}
            {/* begin::Add user */}
            <button type='button' className='btn btn-primary ms-5' onClick={() => setItemIdForUpdate(null)}>
              <KTIcon iconName='plus' className='fs-2' />
              Add Mapping Outlet PIC
            </button>
            {/* end::Add user */}
          </div>
          {/* end::Card toolbar */}
        </div>
        <MappingOutletPicTable />
      </KTCard>
      {itemIdForUpdate !== undefined && <MappingOutletPicEditModal />}
    </>
  )
}

const MappingOutletPicListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Mapping Outlet PIC</PageTitle>
            <MappingOutletPicListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default MappingOutletPicListWrapper
