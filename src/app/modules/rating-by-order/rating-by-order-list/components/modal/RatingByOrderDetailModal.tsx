import {capitalizeEachWord} from '@/app/utils'
import {QUERIES} from '@/_metronic/helpers'
import {Rating as ReactRating} from '@smastrom/react-rating'
import moment from 'moment'
import {FC, useMemo} from 'react'
import {FormattedNumber} from 'react-intl'
import {useQuery} from 'react-query'
import {useModalRating} from '../../../core/ModalRatingProvider'
import {Rating} from '../../../core/_models'
import {getRatingById} from '../../../core/_requests'

type Props = {
  order: Rating | undefined
}

const RatingByOrderDetailModal: FC<Props> = ({order}) => {
  const {setShow} = useModalRating()
  const {data: response} = useQuery(
    `${QUERIES.RATING_LIST}-rating-${order?.guid}`,
    () => {
      return getRatingById(order?.guid || '')
    },
    {
      enabled: Boolean(order?.guid),
    }
  )
  const orderData = useMemo(() => response?.response?.data, [response])

  const subTotal = useMemo(() => {
    let subtotal = 0
    orderData?.book_order?.data?.detail?.forEach((detail) => {
      const amount = (detail?.product?.qty || 0) * (detail?.product?.sell_price || 0)
      subtotal += amount
    })

    return subtotal
  }, [orderData])

  return (
    <div className='modal-content'>
      <div className='modal-body'>
        <div className='row'>
          <div className='col-12'>
            <h1>
              Order Detail{' '}
              {orderData?.book_order?.data?.book_order_number
                ? `(${orderData?.book_order?.data?.book_order_number})`
                : ''}
            </h1>
          </div>
          <hr />
          <div className='col-12'>
            <div className='row'>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Gender</span>
                  <span>{orderData?.book_order?.data?.customer?.gender || '-'}</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Customer Name</span>
                  <span>{orderData?.book_order?.data?.customer?.name || '-'}</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Phone</span>
                  <span>{orderData?.book_order?.data?.customer?.phone || '-'}</span>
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
                    {orderData?.book_order?.data?.detail?.map((detail) => (
                      <tr key={detail.book_detail_guid}>
                        <td>{detail?.product?.product_name}</td>
                        <td className='min-w-125px'>{detail?.product?.varian_name}</td>
                        <td>
                          <div className='d-flex flex-row gap-3 align-items-center'>
                            <span>{`${detail?.product?.qty}x`}</span>
                          </div>
                        </td>
                        <td className='min-w-125px'>
                          Rp. <FormattedNumber value={detail?.product?.sell_price || 0} />
                        </td>
                        <td className='min-w-125px'>
                          Rp.{' '}
                          <FormattedNumber
                            value={(detail?.product?.qty || 0) * (detail?.product?.sell_price || 0)}
                          />
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={4} className='text-end fw-bold'>
                        Total
                      </td>
                      <td className='fw-bold'>
                        Rp. <FormattedNumber value={subTotal} />
                      </td>
                    </tr>
                  </tbody>
                  {/* end::Table body */}
                </table>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Status</span>
                  <span>
                    {capitalizeEachWord(orderData?.book_order?.data?.status_booking || '')}
                  </span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Therapist</span>
                  <span>{orderData?.book_order?.data?.teraphist?.name || '-'}</span>
                </div>
              </div>
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Rating</span>
                  <ReactRating value={orderData?.rating || 0} readOnly className='w-150px' />
                </div>
              </div>
              <div className='col-12'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Feedback</span>
                  <span>{orderData?.comment || '-'}</span>
                </div>
              </div>
              {/* <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Payment Channel</span>
                  <span>
                    {orderData?.book_order?.data?.transaction?.payment?.payment_channel_name || '-'}
                  </span>
                </div>
              </div> */}
              <div className='col-4'>
                <div className='mb-5 d-flex flex-column'>
                  <span className='form-label text-muted'>Transaction Date</span>
                  <span>
                    {orderData
                      ? moment(orderData?.book_order?.data?.created_at).format(
                          'DD MMMM yyyy HH:mm:ss'
                        )
                      : moment().format('DD MMMM yyyy HH:mm:ss')}
                  </span>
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
