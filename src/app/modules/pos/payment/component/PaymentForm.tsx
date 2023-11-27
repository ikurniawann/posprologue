import { FC, useEffect, useMemo } from 'react'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'
import { useQueryResponseLoading } from '../core/QueryResponsePaymentMethodProvider'
import { IPaymentDummyState, PaymentChannel, PaymentMethod } from '../core/_model_payment_methods'
import { useCartContext } from '../../cart-list/core/CartProvider'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { QueryRequestPaymentMethodProvider } from '../core/QueryRequestPaymentMethodProvider'
import { QueryResponsePaymentMethodProvider } from '../core/QueryResponsePaymentMethodProvider'

const PaymentForm: FC = () => {
  const { calculate } = useCartContext()
  const paymentChannels = IPaymentDummyState
  // const paymentChannels = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => paymentChannels, [paymentChannels])

  const paymentMethodList = paymentChannels.map((item) => (
    item.payment_method
  ));

  const removeDuplicates = (data) => {
    const uniqueObjects = data.filter((object, index) => {
      return data.findIndex((obj) => obj.guid === object.guid) === index;
    });
    return uniqueObjects;
  };

  useEffect(() => {
    // console.log(data)
  }, [])

  return (
    <ModalProvider>
      <QueryRequestPaymentMethodProvider>
        <QueryResponsePaymentMethodProvider>
          <div className='row'>
            {removeDuplicates(paymentMethodList).map((item: PaymentMethod, i: number) => (
              <div
                className={`col-12 
                ${i === (paymentMethodList.length - 1) ? '' :
                    'border-bottom w-100 py-3'}`}>
                <div className='mb-3'>
                  <label htmlFor='name' className='form-label'>
                    <span className='h3'>
                      {item?.payment_method_name}
                    </span>
                  </label>
                  {
                    item.payment_method_name === 'Cash' && <input
                      type='text'
                      id='note'
                      className='form-control form-control-solid'
                      placeholder={`${calculate.grand_total || 0}`}
                    />
                  }
                </div>
                {
                  item.payment_method_name === 'Cash' &&
                  <div className='d-flex flex-row col-12 mb-5 gap-3'>
                    <button
                      className='btn btn-outline btn-outline-primary btn-outline-default'>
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
                        className='btn btn-outline btn-outline-primary btn-outline-default'>
                        50.000
                      </button>}
                    {
                      calculate.grand_total < 100000 &&
                      <button
                        className='btn btn-outline btn-outline-primary btn-outline-default'>
                        10.0000
                      </button>
                    }
                  </div>
                }
                {
                  item?.payment_method_name !== 'Cash' &&
                  <div className='d-flex flex-row col-12 mb-5 gap-3'>
                    {data.filter((paymentChannel) => paymentChannel.payment_method?.guid === item.guid).map((paymentChannel) => (
                      <div key={paymentChannel.guid}>
                        <button
                          className='btn btn-outline btn-outline-primary btn-outline-default'>
                          {paymentChannel.payment_channel_name}
                        </button>
                      </div>
                    ))}
                  </div>
                }
              </div>
            ))}
          </div>
          {isLoading && <TableLoading />}
        </QueryResponsePaymentMethodProvider>
      </QueryRequestPaymentMethodProvider>
    </ModalProvider>
  )
}

export default PaymentForm
