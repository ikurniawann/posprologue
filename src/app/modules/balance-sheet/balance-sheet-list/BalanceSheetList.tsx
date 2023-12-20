import { FC } from 'react'
import { KTCard } from '../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../_metronic/layout/core'
import { QueryResponseProvider, useQueryResponseData, useQueryResponseLoading } from '../core/QueryResponseProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import { BalanceSheetListHeader } from './components/header/BalanceSheetListHeader'
import { BalanceSheetTable } from './table/BalanceSheetTable'

const BalanceSheetListPage: FC = () => {

  return (
    <>
      <KTCard className='shadow-wit-2'>
        <BalanceSheetListHeader />
        <BalanceSheetTable />
      </KTCard>
    </>
  )
}

const BalanceSheetListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <>
            <PageTitle breadcrumbs={[]}>Balance Sheet</PageTitle>
            <BalanceSheetListPage />
          </>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default BalanceSheetListWrapper
