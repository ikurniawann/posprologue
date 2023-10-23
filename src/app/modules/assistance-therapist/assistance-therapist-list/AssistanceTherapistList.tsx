import { FC } from 'react'
import { AssistanceTherapistTable } from './table/AssistanceTherapistListTable'
import { KTCard } from '@/_metronic/helpers'
import { AssistanceTherapistListHeader } from './components/header/AssistanceTherapistListHeader'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'

const AssistanceTherapistListPage: FC = () => {
  return (
    <>
      <KTCard>
        <AssistanceTherapistListHeader />
        <AssistanceTherapistTable />
      </KTCard>
    </>
  )
}

const AssistanceTherapistListWrapper: FC = () => {
    return (
      <QueryRequestProvider>
        <QueryResponseProvider>
        <AssistanceTherapistListPage />
        </QueryResponseProvider>
      </QueryRequestProvider>
    )
  }
  
  export default AssistanceTherapistListWrapper
