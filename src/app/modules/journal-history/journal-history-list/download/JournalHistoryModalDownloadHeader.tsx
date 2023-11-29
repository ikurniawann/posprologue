import { FC } from 'react'

type Props = {
  closeModal: () => void
}

const JournalHistoryModalDownloadHeader: FC<Props> = ({ closeModal }) => {

  return (
    <div className='modal-header'>
      <div />
      {/* begin::Modal title */}
      <h2 className='fw-bolder'>
        Download File
      </h2>
      {/* end::Modal title */}
      {/* begin::Close */}
      <div />
      {/* end::Close */}
    </div>
  )
}

export { JournalHistoryModalDownloadHeader }
