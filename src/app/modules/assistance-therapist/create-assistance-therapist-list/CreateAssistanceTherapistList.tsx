import { KTCard } from '@/_metronic/helpers'
import { FC } from 'react'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { CreateAssistanceTherapistTable } from './table/CreateAssistanceTherapistListTable'

const CreateAssistanceTherapistListPage: FC = () => {

  return (
    <>
      <KTCard>
        <CreateAssistanceTherapistTable />
      </KTCard>
    </>
  )
}

const AssistanceTherapistListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <CreateAssistanceTherapistListPage />
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default AssistanceTherapistListWrapper
