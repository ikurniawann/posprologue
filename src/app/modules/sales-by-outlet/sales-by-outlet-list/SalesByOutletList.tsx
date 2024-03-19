import { KTCard } from '@/_metronic/helpers'
import React from 'react'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { SalesByOutletListHeader } from './components/header/SalesByOutletListHeader'
import { SalesByOutletTable } from './table/SalesByOutletTable'

const SalesByOutletList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <SalesByOutletListHeader />
        <SalesByOutletTable />
      </KTCard>
    </>
  )
}

const SalesByOutletListWrapper = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <SalesByOutletList />
        </QueryResponseProvider>
      </QueryRequestProvider>
    </>
  )
}

export { SalesByOutletListWrapper }
