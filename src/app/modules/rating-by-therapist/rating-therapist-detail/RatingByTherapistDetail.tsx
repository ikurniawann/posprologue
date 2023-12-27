import {KTCard} from '@/_metronic/helpers'
import {Modal} from 'react-bootstrap'
import {IntlProvider} from 'react-intl'
import {
  ModalRatingProvider,
  useModalRating,
} from '@/app/modules/rating-by-order/core/ModalRatingProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/DetailResponseProvider'
import {RatingByOrderListHeader} from '@/app/modules/rating-by-order/rating-by-order-list/components/header/RatingByOrderHeader'
import {RatingByOrderDetailModal} from '@/app/modules/rating-by-order/rating-by-order-list/components/modal/RatingByOrderDetailModal'
import {RatingByOrderTable} from '@/app/modules/rating-by-order/rating-by-order-list/table/RatingByOrderTable'
import {RatingByTherapistDetailTable} from './table/RatingByTherapistDetailTable'

const RatingByTherapistDetail = () => {
  const {show, order, setShow} = useModalRating()
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <RatingByOrderListHeader />
        <RatingByTherapistDetailTable />
      </KTCard>

      <Modal
        className='modal fade'
        dialogClassName='modal-xl'
        show={show}
        onHide={() => setShow(false)}
      >
        {order && <RatingByOrderDetailModal order={order} />}
      </Modal>
    </>
  )
}

const RatingByTherapistDetailWrapper = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <IntlProvider locale='id'>
            <ModalRatingProvider>
              <RatingByTherapistDetail />
            </ModalRatingProvider>
          </IntlProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </>
  )
}

export {RatingByTherapistDetailWrapper}
