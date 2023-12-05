import { IntlProvider, FormattedNumber } from 'react-intl'
import { useCartContext } from '../../core/CartProvider'
const CalculateCart = () => {
    const { calculate } = useCartContext()
    return (
        <div className='d-flex flex-stack bg-success rounded-3 p-6 mb-11'>
            <div className='fs-6 text-white'>
                <span className='d-block lh-1 mb-3 fs-4'>Quantity</span>
                <span className='d-block lh-1 mb-3 fs-4'>Subtotal</span>
                <span className='d-block lh-1 mb-3 fs-4'>Discounts</span>
                {/* <span className='d-block lh-1 mb-3 fs-4'>Shipping</span> */}
                <span className='d-block lh-1 mb-3 fs-4'>Tax</span>
                <span className='d-block lh-1 mb-6 fs-4'>Service</span>
                <span className='d-block fw-bold fs-2 lh-1'>Grandtotal</span>
            </div>
            <div className='fs-6 fw-bold text-white text-end'>
                <span className='d-block lh-1 mb-3 fs-3' data-kt-pos-element='quantity'>
                    {calculate.total_qty}
                </span>
                <span className='d-block lh-1 mb-3 fs-3' data-kt-pos-element='subtotal'>
                    <IntlProvider locale='id'>
                        <FormattedNumber
                            value={
                                calculate.subtotal || 0
                            }
                        />
                    </IntlProvider>
                </span>
                <span className='d-block lh-1 mb-3 fs-3' data-kt-pos-element='discount'>

                    <>
                        {calculate.total_discount_perc > 0 && calculate.total_discount_perc + '% '}
                        {calculate.total_discount_perc > 0 && '('}
                        <IntlProvider locale='id'>
                            <FormattedNumber
                                value={
                                    calculate.total_discount || 0
                                }
                            />
                        </IntlProvider>
                        {calculate.total_discount_perc > 0 && ')'}
                    </>
                </span>
                {/* <span className='d-block lh-1 mb-3 fs-3' data-kt-pos-element='shipping'>
                    <IntlProvider locale='id'>
                        <FormattedNumber
                            value={
                                calculate.total_shipping || 0
                            }
                        />
                    </IntlProvider>
                </span> */}
                <span className='d-block lh-1 mb-3 fs-3' data-kt-pos-element='tax'>
                    <IntlProvider locale='id'>
                        <FormattedNumber
                            value={
                                calculate.total_tax || 0
                            }
                        />
                    </IntlProvider>
                </span>
                <span className='d-block lh-1 mb-6 fs-3' data-kt-pos-element='service'>
                    <IntlProvider locale='id'>
                        <FormattedNumber
                            value={
                                calculate.total_service || 0
                            }
                        />
                    </IntlProvider>
                </span>
                <span className='d-block fs-2 lh-1' data-kt-pos-element='grand_total'>
                    <IntlProvider locale='id'>
                        <FormattedNumber
                            value={
                                calculate.grand_total || 0
                            }
                        />
                    </IntlProvider>
                </span>
            </div>
        </div>
    )
}

export { CalculateCart }
