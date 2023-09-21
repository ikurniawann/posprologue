import { FC, useState } from 'react'
import { IntlProvider, FormattedNumber } from 'react-intl'
import { CartPriceFormModal } from '../../components/modal/CartPriceFormModal'

type Props = {
  cart_price?: number,
  cart_price_discount?: number,
}

const CartPriceCell: FC<Props> = ({ cart_price, cart_price_discount }) => {
  const [showModal, setShowModal] = useState<boolean>(false)
  return <>
    <span
      className='fw-bold text-primary fs-3 cursor-pointer text-hover-primary justify-center'
      data-kt-pos-element='item-total'
      onClick={() => setShowModal(true)}
    >
      <div>
        <IntlProvider locale='id'>
          <FormattedNumber
            value={
              cart_price || 0
            }
          />
        </IntlProvider>
      </div>
      {cart_price_discount! > 0 && <div style={{ textDecoration: 'line-through' }}>
        <IntlProvider locale='id'>
          <FormattedNumber
            value={
              cart_price_discount || 0
            }
          />
        </IntlProvider>
      </div>}
    </span>
    <CartPriceFormModal
      show={showModal}
      closeModal={() => setShowModal(false)}
    />
  </>
}

export { CartPriceCell }
