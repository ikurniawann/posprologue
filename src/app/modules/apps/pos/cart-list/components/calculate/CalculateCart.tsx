import { useCartContext } from '../../core/CartProvider'
const CalculateCart = () => {
    const { calculate } = useCartContext()
    return (
        <div className='d-flex flex-stack bg-success rounded-3 p-6 mb-11'>
            <div className='fs-6 fw-bold text-white'>
                <span className='d-block lh-1 mb-2 fs-4'>Quantity</span>
                <span className='d-block lh-1 mb-2 fs-4'>Subtotal</span>
                <span className='d-block lh-1 mb-2 fs-4'>Discounts</span>
                <span className='d-block lh-1 mb-2 fs-4'>Shipping</span>
                <span className='d-block lh-1 mb-2 fs-4'>Tax</span>
                <span className='d-block lh-1 mb-9 fs-4'>Service</span>
                <span className='d-block fs-2 lh-1'>Grandtotal</span>
            </div>
            <div className='fs-6 fw-bold text-white text-end'>
                <span className='d-block lh-1 mb-2 fs-3' data-kt-pos-element='quantity'>
                    {calculate.total_qty}
                </span>
                <span className='d-block lh-1 mb-2 fs-3' data-kt-pos-element='subtotal'>
                    {calculate.subtotal}
                </span>
                <span className='d-block lh-1 mb-2 fs-3' data-kt-pos-element='discount'>
                    {calculate.total_discount}
                </span>
                <span className='d-block lh-1 mb-2 fs-3' data-kt-pos-element='shipping'>
                    {calculate.total_shipping}
                </span>
                <span className='d-block lh-1 mb-2 fs-3' data-kt-pos-element='tax'>
                    {calculate.total_tax}
                </span>
                <span className='d-block lh-1 mb-9 fs-3' data-kt-pos-element='service'>
                    {calculate.total_service}
                </span>
                <span className='d-block fs-2 lh-1' data-kt-pos-element='grand_total'>
                    {calculate.total_grand_total}
                </span>
            </div>
        </div>
    )
}

export { CalculateCart }
