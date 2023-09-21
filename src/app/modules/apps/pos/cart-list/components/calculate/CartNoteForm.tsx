import { FC } from 'react'
import { ModalProvider } from '../../../../../order/core/_ModalProvider'

const CartNoteForm: FC = () => {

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
            />
          </div>
        </div>
      </div>
    </ModalProvider>
  )
}

export default CartNoteForm
