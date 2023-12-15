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
import { applyDiscount, createTransaction } from '../../core/_requests'

type Props = {
  closeModal: () => void
}

const PaymentModalHeader: FC<Props> = ({ closeModal }) => {

  const { calculate, clear_transaction } = useCartContext()
  const [isLoading, setLoading] = useState<boolean>(false)
  const { set_payment, payment, transaction } = usePaymentContext()
  const { swal } = useSwal()

  const onPayment = () => {
    setLoading(true)

    createTransaction(transaction)
      .then((data: any) => {

        if (data?.response?.code === RESP.SUCCESS) {

          const transaction_guid = data?.response?.data?.guid!
          if (calculate.total_discount > 0) {

            const discount_type = calculate.total_discount_perc > 0 ? 'percentage' : 'amount'
            const discount_value = discount_type === 'percentage' ? calculate.total_discount_perc / 100 : calculate.total_discount
            const body = {
              transaction_guid: transaction_guid!,
              discount: {
                guid: '',
                discount_type: discount_type, // percentage, amount
                discount_value: discount_value.toString()
              },
              remarks: ''
            }

            applyDiscount(body)

          }

          set_payment({ ...payment, transaction_guid: transaction_guid })
          payment.transaction_guid = transaction_guid
          createPayment(payment)
            .then((data: any) => {
              if (data?.response?.code === RESP.SUCCESS) {
                const change = payment.amount! - calculate.grand_total;
                clear_transaction()
                closeModal()
                payment.remarks = ''
                payment.payment_channel_guid = ''
                payment.payment_method_guid = ''
                set_payment(payment)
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

          return
        }

        toast.error(data?.response?.message_en)
      })
      .catch((err) => {
        console.error(err)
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
