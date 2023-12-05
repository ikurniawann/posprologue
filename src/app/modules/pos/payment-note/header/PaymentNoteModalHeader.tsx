import { FC } from 'react'
import { useCartContext } from '../../cart-list/core/CartProvider'
import { usePaymentContext } from '../../core/PaymentProvider'
import { useSwal } from '@/app/core/SwalProvider'
import { formatRupiah } from '@/app/utils'
import { createPayment } from '../../payment/core/_requests'
import { initialCustomer } from '@/app/modules/sales-marketing/customer/core/_models'

type Props = {
  closeModal: () => void
  closeModalPayment: () => void
}

const PaymentNoteModalHeader: FC<Props> = ({ closeModal, closeModalPayment }) => {

  const { set_carts, calculate, set_customer } = useCartContext()
  const { payment } = usePaymentContext()
  const { swal } = useSwal()

  const onPayment = () => {
    payment.amount! = calculate.grand_total
    createPayment(payment)
      .then((data: any) => {

        const change = payment.amount! - calculate.grand_total;
        set_carts([])
        set_customer(initialCustomer)
        closeModal()
        closeModalPayment()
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
      })
      .catch((err) => console.error(err))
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
        Input Note
      </h2>
      {/* end::Modal title */}

      {/* begin::Close */}
      <button
        onClick={onPayment}
        className='btn btn-primary'>
        Bayar
      </button>
      {/* end::Close */}
    </div>
  )
}

export { PaymentNoteModalHeader }
