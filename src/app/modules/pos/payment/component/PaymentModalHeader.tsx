import { FC } from 'react'
import { KTIcon } from '../../../../../_metronic/helpers'
import { useCartContext } from '../../cart-list/core/CartProvider'
import { FormattedNumber, IntlProvider } from 'react-intl'

type Props = {
  closeModal: () => void
}

const PaymentModalHeader: FC<Props> = ({ closeModal }) => {

  const { calculate } = useCartContext()

  return (
    <div className='modal-header'>
      <button
        onClick={() => closeModal()}
        className='btn btn-outline btn-outline-danger btn-outline-default'>
        Cancel
      </button>
      {/* begin::Modal title */}
      <h2 className='fw-bolder'>
        Grand Total : <IntlProvider locale='id'>
          <FormattedNumber
            value={
              calculate.grand_total || 0
            }
          />
        </IntlProvider>
      </h2>
      {/* end::Modal title */}

      {/* begin::Close */}
      <button
        onClick={() => closeModal()}
        className='btn btn-primary'>
        Bayar
      </button>
      {/* end::Close */}
    </div>
  )
}

export { PaymentModalHeader }
