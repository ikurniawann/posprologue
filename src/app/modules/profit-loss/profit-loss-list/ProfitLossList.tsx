import { FC } from 'react'
import { KTCard } from '../../../../_metronic/helpers'
import { PageTitle } from '../../../../_metronic/layout/core'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import { ProfitLossTable } from './table/ProfitLossTable'
import { ProfitLossListHeader } from './components/header/ProfitLossListHeader'
import { ProfitLossProvider } from '../core/RequestProvider'

const ProfitLossListPage: FC = () => {

  return (
    <KTCard className='shadow-wit-2'>
      <ProfitLossListHeader />
      <ProfitLossTable />
    </KTCard>
  )
}

const ProfitLossListWrapper: FC = () => {
  return (
    <ProfitLossProvider>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <>
              <PageTitle breadcrumbs={[]}>Profit & Loss</PageTitle>
              <ProfitLossListPage />
            </>
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </ProfitLossProvider>
  )
}

export default ProfitLossListWrapper
