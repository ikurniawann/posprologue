import { FC } from 'react'
import { toAbsoluteUrl } from '../../../../../../_metronic/helpers'
import { useCartContext } from '../../../cart-list/core/CartProvider'
import { IntlProvider, FormattedNumber } from 'react-intl'

type Props = {
  row: any
  index: number
}

const CustomGrid: FC<Props> = ({ row, index }) => {
  const { set_cart } = useCartContext()
  const addCart = () => {
    const cart = {
      product_id: row.id,
      qty: 1,
      discount: row.discount ?? 0,
      product_price: row.price,
      cart_product_name: row.name,
      product: row,
    }
    set_cart(cart)
  }

  return (
    <div className="mw-100 cursor-pointer col-lg-3 col-xxl-2 mb-5">
      <div className='card h-100' onClick={addCart}>
        <div className='card-body rounded-3 text-center p-0'>
          <div className='d-flex flex-column h-100'>
            <div style={{ flex: 1 }}>
              <div className=''>
                <img
                  src={toAbsoluteUrl(row.image_thumbnail_url || '/media/logos/logo-twothirds.png')}
                  onError={({ currentTarget }) => {
                    currentTarget.onerror = null
                    currentTarget.src = toAbsoluteUrl('/media/logos/logo-twothirds.png')
                  }}
                  className='rounded-top-3 mb-4 w-100 h-100'
                  alt=''
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className='text-start p-4'>
                  <span className='fw-bold text-gray-800 cursor-pointer text-hover-primary fs-6'>
                    {row.name}
                  </span>
                </div>
            </div>
            {/* <span className='text-success text-center fw-bold fs-1' style={{flex: 'none'}}>
            <IntlProvider locale='id'>
              Rp. <FormattedNumber value={row.price || 0} />
            </IntlProvider>
          </span> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export { CustomGrid }
