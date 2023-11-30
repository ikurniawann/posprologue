import { RawMaterialStockOpname } from "@/app/modules/raw-material-stock-opname/core/_models"
import { RawMaterialStockOpnameConfirmationList } from "@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameConfirmationList"
import { FC } from "react"
import { Modal } from "react-bootstrap"

type Props = {
  show: boolean
  closeModal: () => void
  onSuccess?: any
}

const ModalRawMaterialStockOpnameConfirmation: FC<Props> = ({
  show,
  closeModal,
  onSuccess,
}) => {
  return (
    <Modal className='modal fade' dialogClassName='modal-xl' show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <RawMaterialStockOpnameConfirmationList />
        </div>
        <div className='d-flex py-8 px-10 justify-content-end'>
            <button onClick={closeModal} className='btn btn-light me-5'>
              Cancel
            </button>
          <button onClick={() => onSuccess("Draft")} className='btn bg-transparent border border-primary text-primary me-5'>Save as Draft</button>
          <button onClick={() => onSuccess("Waiting For Approval")} className='btn btn-primary'>Submit for Approval</button>
        </div>
      </div>
    </Modal>
  )
}

export {ModalRawMaterialStockOpnameConfirmation}