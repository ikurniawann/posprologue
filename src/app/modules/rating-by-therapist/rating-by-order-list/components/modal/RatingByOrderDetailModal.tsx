import {Rating} from '@smastrom/react-rating'
import {FC} from 'react'
import {useModalRating} from '../../../core/ModalRatingProvider'
import {RatingByTherapist} from '../../../core/_models'

type Props = {
  order: RatingByTherapist | undefined
}

const RatingByOrderDetailModal: FC<Props> = ({order}) => {
  const {setShow} = useModalRating()
  return (
    <div className='modal-content'>
      <div className='modal-body'>
        <div className='row'>
          <div className='col-12'>
            <h1>Order Detail</h1>
          </div>
          <hr />
          <div className='col-12'>
            <div className='row'>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Therapist</span>
                  <span>{order?.employee?.name}</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Rating</span>
                  <Rating value={order?.avg_rating || 0} readOnly className='w-150px' />
                </div>
              </div>
            </div>
          </div>
          <div className='d-flex flex-row justify-content-center mt-10'>
            <button
              className='btn btn-primary min-w-250px'
              type='button'
              onClick={() => setShow(false)}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export {RatingByOrderDetailModal}
