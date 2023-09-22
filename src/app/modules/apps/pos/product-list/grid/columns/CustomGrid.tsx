import { FC } from 'react'
import { toAbsoluteUrl } from '../../../../../../../_metronic/helpers'
import { useCartContext } from '../../../cart-list/core/CartProvider'
import { IntlProvider, FormattedNumber } from 'react-intl'

type Props = {
    row: any,
    index: number
}

const CustomGrid: FC<Props> = ({ row, index }) => {
    const { method_cart_data } = useCartContext();
    const addCart = () => {

        const randomNumber = Math.floor(Math.random() * 100) + 1;

        method_cart_data({
            id: randomNumber,
            product_id: row.id,
            qty: 1,
            discount: row.discount ?? 0,
            product_price: row.price,
            cart_product_name: row.title,
        });
    }

    return <div className='card card-flush flex-row-fluid p-6 pb-5 mw-100 cursor-pointer' onClick={addCart}>
        {/*begin::Body*/}
        <div className='card-body text-center'>
            {/*begin::Food img*/}
            <img
                src={toAbsoluteUrl(row.image)}
                className='rounded-3 mb-4 w-150px h-150px w-xxl-200px h-xxl-200px'
                alt=''
            />
            {/*end::Food img*/}
            {/*begin::Info*/}
            <div className='mb-2'>
                {/*begin::Title*/}
                <div className='text-center'>
                    <span className='fw-bold text-gray-800 cursor-pointer text-hover-primary fs-3 fs-xl-1'>
                        {row.title}
                    </span>
                </div>
                {/*end::Title*/}
            </div>
            {/*end::Info*/}
            {/*begin::Total*/}
            <span className='text-success text-end fw-bold fs-1'><IntlProvider locale='id'>
                Rp.{' '}
                <FormattedNumber
                    value={
                        row.price || 0
                    }
                />
            </IntlProvider></span>
            {/*end::Total*/}
        </div>
        {/*end::Body*/}
    </div>

}

export { CustomGrid }
