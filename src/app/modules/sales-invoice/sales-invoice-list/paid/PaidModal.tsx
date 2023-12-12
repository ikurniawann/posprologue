import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import PaidForm from './PaidForm'

type Props = {
  id: string
  show: boolean
  closeModal: () => void
}

const PaidModal: FC<Props> = ({ id, show, closeModal }) => {

  return (
    <Modal show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <PaidForm id={id} closeModal={closeModal} />
        </div>
      </div>
    </Modal>
  )
}

export { PaidModal }
