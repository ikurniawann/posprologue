import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import JournalHistoryModalDownloadTable from './table/JournalHistoryModalDownloadTable'
import { JournalHistoryModalDownloadHeader } from './JournalHistoryModalDownloadHeader'
import { FileUpload } from '../../core/_models'

type Props = {
  show: boolean
  closeModal: () => void,
  file_uploads: FileUpload[]
}

const JournalHistoryModalDownload: FC<Props> = ({ show, closeModal, file_uploads }) => {
  return (
        <Modal show={show} dialogClassName='modal-lg' onHide={closeModal}>
          <div className='modal-content'>
            <JournalHistoryModalDownloadHeader closeModal={closeModal} />
            <div className='modal-body'>
              <JournalHistoryModalDownloadTable file_uploads={file_uploads}/>
              <div className='col-12 mt-5'>
                    <div className='row'>
                      <div className='col-6'></div>
                      <div className='col-6'>
                        <div className='d-flex justify-content-end gap-3'>
                          <button className='btn btn-danger' onClick={closeModal}>
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
            </div>
          </div>
        </Modal>
  )
}

export { JournalHistoryModalDownload }
