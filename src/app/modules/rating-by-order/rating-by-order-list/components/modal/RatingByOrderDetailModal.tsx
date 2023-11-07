import {Rating} from '@smastrom/react-rating'
import moment from 'moment'
import React, {FC} from 'react'
import {FormattedNumber} from 'react-intl'
import {useModalRating} from '../../../core/ModalRatingProvider'
import {RatingByOrder} from '../../../core/_models'

type Props = {
  order: RatingByOrder | undefined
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
                  <span className='form-label text-muted'>Order ID</span>
                  <span>{order?.order_id}</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Customer Name</span>
                  <span>{order?.customer?.name}</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Phone</span>
                  <span>{order?.customer?.phone}</span>
                </div>
              </div>
              <div className='col-12'>
                <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
                  {/* begin::Table head */}
                  <thead>
                    <tr className='fw-bold text-muted'>
                      <th className='min-w-150px'>Treatment</th>
                      <th className='min-w-140px'>Durasi</th>
                      <th className='min-w-120px'>Quantity</th>
                      <th className='min-w-120px'>Harga</th>
                      <th className='min-w-120px'>Subtotal</th>
                      <th className='min-w-120px'></th>
                    </tr>
                  </thead>
                  {/* end::Table head */}
                  {/* begin::Table body */}
                  <tbody>
                    <tr>
                      <td>SKU00001</td>
                      <td className='min-w-125px'>60 menit</td>
                      <td>
                        <div className='d-flex flex-row gap-3 align-items-center'>
                          <span>1x</span>
                        </div>
                      </td>
                      <td className='min-w-125px'>
                        Rp. <FormattedNumber value={550000} />
                      </td>
                      <td className='min-w-125px'>
                        Rp. <FormattedNumber value={550000} />
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={4} className='text-end fw-bold'>
                        Total
                      </td>
                      <td className='fw-bold'>
                        Rp. <FormattedNumber value={550000} />
                      </td>
                    </tr>
                  </tbody>
                  {/* end::Table body */}
                </table>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Status</span>
                  <span>Done</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Therapist</span>
                  <span>Banu Rusman</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Rating</span>
                  <Rating value={5} readOnly className='w-150px' />
                </div>
              </div>
              <div className='col-12'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Feedback</span>
                  <span>Lorem ipsum dolor sit amet</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Payment Channel</span>
                  <span>BCA Virtual Account</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Transaction Date</span>
                  <span>{moment().format('DD MMMM yyyy HH:mm:ss')}</span>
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
