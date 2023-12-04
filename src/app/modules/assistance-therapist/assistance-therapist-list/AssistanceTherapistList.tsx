import {KTCard, KTIcon} from '@/_metronic/helpers'
import {FC, useState} from 'react'
import {AssistanceTherapistModal} from '../components/AssistanceTherapistModal'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {AssistanceTherapistListFilter} from './components/header/AssistanceTherapistListFilter'
import {AssistanceTherapistListSearchComponent} from './components/header/AssistanceTherapistListSearchComponent'
import {AssistanceTherapistTable} from './table/AssistanceTherapistListTable'
import {
  AssistanceTherapistFormProvider,
  useAssistanceTherapistForm,
} from '../core/AssistanceTherapistFormProvider'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {AssistanceTherapistListHeader} from './components/header/AssistanceTherapistListHeader'

const AssistanceTherapistListPage: FC = () => {
  // const [showAssistanceTherapistModal, setShowAssistanceTherapistModal] = useState<boolean>(false)
  // const [modalPage, setModalPage] = useState<string>('')
  const {modalPage, showAssistanceTherapistModal, closeAdd} = useAssistanceTherapistForm()

  return (
    <>
      <KTCard className='shadow-wit-2'>
        <AssistanceTherapistListHeader />
        <AssistanceTherapistTable />
      </KTCard>
      <AssistanceTherapistModal
        modal_page={modalPage}
        show={showAssistanceTherapistModal}
        closeModal={() => closeAdd()}
        id={''}
        onSuccess={() => {
          closeAdd()
          // refetch()
          // setRequest({...request, page: 1})
        }}
      />
    </>
  )
}

const AssistanceTherapistListWrapper: FC = () => {
  return (
    <DetailResponseProvider>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <AssistanceTherapistFormProvider>
              <AssistanceTherapistListPage />
            </AssistanceTherapistFormProvider>
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </DetailResponseProvider>
  )
}

export default AssistanceTherapistListWrapper
