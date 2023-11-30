import {KTCard} from '@/_metronic/helpers'
import {Modal} from 'react-bootstrap'
import {IntlProvider} from 'react-intl'
import {ModalRatingProvider, useModalRating} from '../core/ModalRatingProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {RatingByOrderListHeader} from './components/header/RatingByOrderHeader'
import {RatingByOrderDetailModal} from './components/modal/RatingByOrderDetailModal'
import {RatingByOrderTable} from './table/RatingByOrderTable'

const RatingByOrderList = () => {
  const {show, order, setShow} = useModalRating()
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <RatingByOrderListHeader />
        <RatingByOrderTable />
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

const RatingByOrderWrapper = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <IntlProvider locale='id'>
            <ModalRatingProvider>
              <RatingByOrderList />
            </ModalRatingProvider>
          </IntlProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </>
  )
}

export {RatingByOrderWrapper}
