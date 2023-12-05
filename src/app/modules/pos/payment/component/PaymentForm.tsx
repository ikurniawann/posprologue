import { useEffect, useMemo, useState } from 'react'
import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'
import { IPaymentDummyState, PaymentChannel, initialFilterPaymentChannel } from '../core/_model_payment_methods'
import { useCartContext } from '../../cart-list/core/CartProvider'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { formatRupiah, removeDots } from '@/app/utils'
import { usePaymentContext } from '../../core/PaymentProvider'
import { PaymentNoteModal } from '../../payment-note/component/PaymentNoteModal'
import { getPaymentChannels } from '../core/_request_payment_methods'

type Props = {
  showNoteModal: () => void
}

const PaymentForm: React.FC<Props> = ({ showNoteModal }) => {
  const { calculate } = useCartContext()
  const { payment, set_payment } = usePaymentContext()
  const [paymentChannels, setPaymentChannels] = useState<Array<PaymentChannel>>([])
  const data = useMemo(() => paymentChannels, [paymentChannels])
  const [value, setValue] = useState(payment)

  const paymentMethodList = paymentChannels.map((item) => (
    item
  ));

  const getPaymentMethodList = async (limit = 10) => {

    try {
      const res = await getPaymentChannels({
        ...initialFilterPaymentChannel,
        filter: { ...initialFilterPaymentChannel.filter },
        limit,
      })
      const total = res?.response?.total_data || 10
      if (total > limit) {
        getPaymentMethodList(total)
        return
      }

      setPaymentChannels(res.response?.data || [])
    } catch (error) { }
  }

  useEffect(() => {
    getPaymentMethodList()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const removeDuplicates = (data) => {
    const uniqueObjects = data.filter((object, index) => {
      return data.findIndex((obj) => obj.payment_method?.guid === object.payment_method?.guid) === index;
    });
    return uniqueObjects;
  };

  const onChange = (e: any, payment_channel_guid: string, payment_channel_name: string, payment_method_guid: string, cash?: boolean) => {
    let price = e?.target?.value?.replaceAll('.', '')
    if (price?.length) {
      try {
        price = parseInt(price)?.toString()
      } catch (error) {
        price = '0'
      }
    } else {
      price = e?.toString()
    }

    if (isNaN(price)) {
      price = '0'
    }

    const newValue = {
      ...value,
      payment_channel_guid: payment_channel_guid,
      payment_channel_name: payment_channel_name,
      payment_method_guid: payment_method_guid,
      amount: !cash ? 0 : parseInt(price),
    }

    set_payment(newValue)
    setValue(
      newValue
    )

    if (!cash) {
      showNoteModal()
    }

  }

  const getValuePrice = useMemo(() => {
    const inNum = parseInt(removeDots(value?.amount?.toString()))
    return isNaN(inNum) ? 0 : formatRupiah(inNum ?? 0)
  }, [value?.amount])

  return (
    <>
          <div className='row'>
            {removeDuplicates(paymentMethodList).map((item: PaymentChannel, i: number) => {
              const inNum = parseInt(removeDots(value?.amount?.toString()))
              const styleSelected1 = inNum === calculate.grand_total && item?.guid === value.payment_channel_guid ? 'btn btn-primary ' : 'btn btn-outline btn-outline-primary btn-outline-default'
              const styleSelected2 = inNum === 50000 && item?.guid === value.payment_channel_guid ? 'btn btn-primary ' : 'btn btn-outline btn-outline-primary btn-outline-default'
              const styleSelected3 = inNum === 100000 && item?.guid === value.payment_channel_guid ? 'btn btn-primary ' : 'btn btn-outline btn-outline-primary btn-outline-default'

              return <div
                key={item.guid}
                className={`col-12 
                ${i === (paymentMethodList.length - 1) ? '' :
                    'border-bottom w-100 py-3 mb-5'}`}>
                <div className='mb-3'>
                  <label htmlFor='name' className='form-label'>
                    <span className='h3'>
                      {item?.payment_method?.payment_method_name}
                    </span>
                  </label>
                  {
                    item?.payment_method?.payment_method_name === 'Cash' &&
                    <input
                      type='text'
                      id='cash'
                      className='form-control form-control-solid'
                      placeholder={`${calculate.grand_total || 0}`}
                      value={getValuePrice}
                      onChange={(e) => onChange(e, item.guid!, item.payment_channel_name!, item.payment_method?.guid!, true)}
                    />
                  }
                </div>
                {
                  item?.payment_method?.payment_method_name === 'Cash' &&
                  <div className='d-flex flex-row col-12 mb-5 gap-3'>
                    <button
                      className={styleSelected1}
                      onClick={() => onChange(calculate.grand_total, item.guid!, item.payment_channel_name!, item.payment_method?.guid!, true)}>
                      <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            calculate.grand_total || 0
                          }
                        />
                      </IntlProvider>
                    </button>
                    {
                      calculate.grand_total < 50000 &&
                      <button
                        className={styleSelected2}
                        onClick={() => onChange(50000, item.guid!, item.payment_channel_name!, item.payment_method?.guid!, true)}>
                        50.000
                      </button>}
                    {
                      calculate.grand_total < 100000 &&
                      <button
                        className={styleSelected3}
                        onClick={() => onChange(100000, item.guid!, item.payment_channel_name!, item.payment_method?.guid!, true)}>
                        100.000
                      </button>
                    }
                  </div>
                }
                {
                  item?.payment_method?.payment_method_name !== 'Cash' &&
                  <div className='d-flex flex-row col-12 mb-5 gap-3'>
                    {data.filter((paymentChannel) => paymentChannel.payment_method?.guid === item?.payment_method?.guid).map((paymentChannel) => {
                      const styleSelected = paymentChannel?.guid === value.payment_channel_guid ? 'btn btn-primary ' : 'btn btn-outline btn-outline-primary btn-outline-default'
                      return <div key={paymentChannel?.guid}>
                        <button
                          className={styleSelected}
                          onClick={() => onChange(calculate.grand_total, paymentChannel.guid!, paymentChannel.payment_channel_name!, paymentChannel?.payment_method?.guid!)}>
                          {paymentChannel.payment_channel_name}
                        </button>
                      </div>
                    })}
                  </div>
                }
              </div>
            })}
          </div>
          {/* {isLoading && <TableLoading />} */}
    </>
  )
}

export default PaymentForm
