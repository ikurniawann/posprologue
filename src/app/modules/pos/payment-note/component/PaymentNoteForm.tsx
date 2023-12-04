import { useState } from 'react'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import { usePaymentContext } from '../../core/PaymentProvider'

type Props = {
}

const PaymentNoteForm: React.FC<Props> = () => {
  const { payment, set_payment } = usePaymentContext()
  const [value, setValue] = useState(payment)

  const onChange = (e: any) => {

    const newValue = {
      ...value,
      remarks: e?.target?.value
    }

    set_payment(newValue)
    setValue(
      newValue
    )
  }

  return (
    <ModalProvider>
      <input
        type='text'
        id='cash'
        className='form-control form-control-solid'
        placeholder={`Additional Note`}
        value={payment.remarks}
        onChange={(e) => onChange(e)}
      />
    </ModalProvider>
  )
}

export default PaymentNoteForm
