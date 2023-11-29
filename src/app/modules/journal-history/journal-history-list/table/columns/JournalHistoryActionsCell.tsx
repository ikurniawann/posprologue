/* eslint-disable jsx-a11y/anchor-is-valid */
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { FC, useEffect, useState } from 'react'
import { JournalHistory } from '../../../core/_models'
import { JournalHistoryModalDownload } from '../../download/JournalHistoryModalDownload'
import { KTSVG } from '@/_metronic/helpers'

type Props = {
  journalHistory: JournalHistory
}

const JournalHistoryActionCell: FC<Props> = ({ journalHistory }) => {

  const [showDownloadModal, setShowDownloadModal] = useState<boolean>(false)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const downloadMultipleFiles = async () => {
    setShowDownloadModal(true)
  };

  return (
    <>
      {journalHistory!.file_upload?.length! > 0 &&
        <div className='d-flex justify-content-center flex-shrink-0'>
          <button
            className='btn btn-icon btn-active-color-primary btn-sm'
            type='button'
            disabled={journalHistory!.file_upload?.length! < 1}
            onClick={downloadMultipleFiles}
          >
            <KTSVG
              path='/media/icons/duotune/files/fil010.svg'
              className='svg-icon-muted svg-icon-2hx me-3'
            />
          </button>
        </div>}
      <JournalHistoryModalDownload
        show={showDownloadModal}
        closeModal={() => setShowDownloadModal(false)}
        file_uploads={journalHistory?.file_upload!}
      />
    </>
  )
}

export { JournalHistoryActionCell }
