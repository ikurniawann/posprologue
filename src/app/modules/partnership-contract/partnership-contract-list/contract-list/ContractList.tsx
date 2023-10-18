import {FC} from 'react'
import {KTCard} from '../../../../../_metronic/helpers'
import {ContractListHeader} from './components/header/ContractListHeader'
import {ContractTable} from './table/ContractListTable'

const ContractListPage: FC = () => {
  return (
    <>
      <KTCard>
        <ContractListHeader />
        <ContractTable />
      </KTCard>
    </>
  )
}

export default ContractListPage
