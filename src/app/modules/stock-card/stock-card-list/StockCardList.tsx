import { FC } from 'react'
import { KTCard } from '../../../../_metronic/helpers'
import { PageTitle } from '../../../../_metronic/layout/core'
import { QueryResponseProvider} from '../core/QueryResponseProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import { StockCardTable } from './table/StockCardTable'
import { StockCardListHeader } from './components/header/StockCardListHeader'

const StockCardListPage: FC = () => { 

  return (
    <KTCard className='shadow-wit-2'>
        <StockCardListHeader />
        <StockCardTable />
      </KTCard>
  )
}

const StockCardListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Stock Card</PageTitle>
            <StockCardListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default StockCardListWrapper
