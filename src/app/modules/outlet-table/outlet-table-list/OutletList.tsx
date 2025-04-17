import { FC } from 'react'
import { KTCard } from '../../../../_metronic/helpers'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { OutletListHeader } from './components/header/OutletListHeader'
import { OutletTable } from './table/OutletListTable'

const OutletListPage: FC = () => {
  return (
    <>
      <KTCard>
        <OutletListHeader />
        <OutletTable />
      </KTCard>
    </>
  )
}

const OutletListWrapper: FC = () => {
  return (
     <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <OutletListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default OutletListWrapper
