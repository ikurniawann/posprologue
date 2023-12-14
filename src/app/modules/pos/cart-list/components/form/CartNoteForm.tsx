import { FC, useEffect, useState } from 'react'
import { ModalProvider } from '../../../../order/core/_ModalProvider'
import { useCartContext } from '../../core/CartProvider'

type Props = {
  closeModal: () => void
}

const CartNoteForm: FC<Props> = ({ closeModal }) => {

  const [note, setNote] = useState<string>('')
  const { remarks, set_remarks } = useCartContext()

  const handleSave = () => {
    set_remarks(note)
    closeModal()
  }

  useEffect(() => {
    setNote(remarks);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


  return (
    <ModalProvider>
      <div className='row'>
        <div className='col-12'>
          <div className='mb-5'>
            <label htmlFor='name' className='form-label'>
              Note
            </label>
            <input
              type='text'
              id='note'
              className='form-control form-control-solid'
              placeholder='-'
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className='col-12'>
        <div className='row'>
          <div className='col-6'></div>
          <div className='col-6'>
            <div className='d-flex justify-content-end gap-3'>
              <button className='btn btn-primary' onClick={handleSave}>Save</button>
              <button className='btn btn-secondary' onClick={closeModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </ModalProvider>
  )
}

export default CartNoteForm
