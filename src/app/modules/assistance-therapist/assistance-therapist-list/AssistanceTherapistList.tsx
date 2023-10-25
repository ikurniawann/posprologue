import {KTCard, KTIcon} from '@/_metronic/helpers'
import {FC, useState} from 'react'
import {AssistanceTherapistModal} from '../components/AssistanceTherapistModal'
import {ListViewProvider} from '../core/ListViewProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {AssistanceTherapistListFilter} from './components/header/AssistanceTherapistListFilter'
import {AssistanceTherapistListSearchComponent} from './components/header/AssistanceTherapistListSearchComponent'
import {AssistanceTherapistTable} from './table/AssistanceTherapistListTable'
import {AssistanceTherapistFormProvider} from '../core/AssistanceTherapistFormProvider'
import {DetailResponseProvider} from '../core/DetailResponseProvider'

const AssistanceTherapistListPage: FC = () => {
  const [showAssistanceTherapistModal, setShowAssistanceTherapistModal] = useState<boolean>(false)
  const [modalPage, setModalPage] = useState<string>('')

  return (
    <>
      <KTCard>
        <div className='card-header border-0 pt-6'>
          <AssistanceTherapistListSearchComponent />
          <div className='card-toolbar'>
            <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
              <AssistanceTherapistListFilter />

              <button
                type='button'
                className='btn btn-primary ms-5'
                onClick={() => {
                  setShowAssistanceTherapistModal(true)
                  setModalPage('Add')
                }}
              >
                <KTIcon iconName='plus' className='fs-2' />
                Add Perbantuan Therapist
              </button>
            </div>
          </div>
        </div>
        <AssistanceTherapistTable />
      </KTCard>
      <AssistanceTherapistModal
        modal_page={modalPage}
        show={showAssistanceTherapistModal}
        closeModal={() => setShowAssistanceTherapistModal(false)}
        id={''}
        onSuccess={() => {
          setShowAssistanceTherapistModal(false)
          // refetch()
          // setRequest({...request, page: 1})
        }}
      />
    </>
  )
}

const AssistanceTherapistListWrapper: FC = () => {
  return (
    <QueryRequestProvider>
      <QueryResponseProvider>
        <ListViewProvider>
          <AssistanceTherapistFormProvider>
            <DetailResponseProvider>
              <AssistanceTherapistListPage />
            </DetailResponseProvider>
          </AssistanceTherapistFormProvider>
        </ListViewProvider>
      </QueryResponseProvider>
    </QueryRequestProvider>
  )
}

export default AssistanceTherapistListWrapper
