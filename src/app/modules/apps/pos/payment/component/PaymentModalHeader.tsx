import { FC } from 'react'
import {KTIcon} from '../../../../../../_metronic/helpers'

type Props = {
  closeModal: () => void
}

const PaymentModalHeader : FC<Props> = ({ closeModal }) => {
  return (
    <div className='modal-header'>
      {/* begin::Modal title */}
      <h2 className='fw-bolder'>Grand Total : 50.000</h2>
      {/* end::Modal title */}

      {/* begin::Close */}
      <div
        className='btn btn-icon btn-sm btn-active-icon-primary'
        data-kt-users-modal-action='close'
        onClick={() => closeModal()}
        style={{cursor: 'pointer'}}
      >
        <KTIcon iconName='cross' className='fs-1' />
      </div>
      {/* end::Close */}
    </div>
  )
}

export {PaymentModalHeader}
