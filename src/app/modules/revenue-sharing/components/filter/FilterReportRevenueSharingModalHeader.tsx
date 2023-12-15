import { KTIcon } from '@/_metronic/helpers'
import { FC } from 'react'

type Props = {
  closeModal: () => void
}

const FilterReportRevenueSharingModalHeader: FC<Props> = ({closeModal}) => {

  return (
    <div className='modal-header'>
      <h2 className='fw-bolder'>Advanced Filter</h2>

      <div
        className='btn btn-icon btn-sm btn-active-icon-primary'
        data-kt-users-modal-action='close'
        onClick={closeModal}
        style={{cursor: 'pointer'}}
      >
        <KTIcon iconName='cross' className='fs-1' />
      </div>
    </div>
  )
}

export { FilterReportRevenueSharingModalHeader }

