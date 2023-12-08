import { FC, useState } from 'react'
import { useCartContext } from '../../cart-list/core/CartProvider'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { usePaymentContext } from '../../core/PaymentProvider'
import { createPayment } from '../core/_requests'
import { useSwal } from '@/app/core/SwalProvider'
import { formatRupiah } from '@/app/utils'
import { initialCustomer } from '@/app/modules/sales-marketing/customer/core/_models'
import { Spinner } from 'react-bootstrap'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'

type Props = {
  closeModal: () => void
}

const PaymentModalHeader: FC<Props> = ({ closeModal }) => {

  const { set_carts, calculate, set_customer } = useCartContext()
  const [isLoading, setLoading] = useState<boolean>(false)
  const { payment } = usePaymentContext()
  const { swal } = useSwal()

  const onPayment = () => {
    setLoading(true)
    createPayment(payment)
      .then((data: any) => {
        if (data?.response?.code === RESP.SUCCESS) {
          const change = payment.amount! - calculate.grand_total;
          set_carts([])
          set_customer(initialCustomer)
          closeModal()
          swal?.fire({
            title: 'Payment Success!',
            html: `Thank you for your payment, your purchases will be procesed. <br/><br/> With ${payment.payment_channel_name} <b>${formatRupiah(payment.amount!)}</b> ${change > 0 ? `<br/><br/> Change of <b>${formatRupiah(change)}</b>` : ''}`,
            icon: 'success',
            buttonsStyling: false,
            confirmButtonText: 'Done',
            customClass: {
              confirmButton: 'w-100 btn fw-bold btn-primary',
            },
          })
          return
        }
        toast.error(data?.response?.message_en)
      })
      .catch((err) => console.error(err))
      .finally(() => {
        setLoading(false)
      })
  }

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
        disabled={(payment?.amount ?? 0) < calculate.grand_total}
        onClick={onPayment}
        className='btn btn-primary'>
        {isLoading ? (
          <Spinner animation='border' color='white' size='sm' />
        ) : (
          'Bayar'
        )}
      </button>
      {/* end::Close */}
    </div>
  )
}

export { PaymentModalHeader }
