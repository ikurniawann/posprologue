import { FC, useEffect, useMemo, useState } from 'react'
import { ModalProvider } from '../../../../order/core/_ModalProvider'
import { useCartContext } from '../../core/CartProvider'
import { formatRupiah, removeDots } from '@/app/utils'

const CartEditForm: FC = () => {
  const { method_cart_data, set_cart, cart, set_variant_selected } = useCartContext()
  const [discountType, setDiscountType] = useState('percent')
  const [discount, setDiscount] = useState(0)
  const [varianSelected, setVariantSelected] = useState<any>()
  const [note, setNote] = useState<string>('')

  const [qty, setQty] = useState<number>(1)

  const product_price = (varianSelected?.price! ?? 0)
  const discountAmount = ((product_price! * qty!) * discount!) / 100;
  const discountedPercentPrice = discountAmount ?? 0;
  const price_discount = discount! > 0 ? discountType === 'percent' ? discountedPercentPrice : discount! : 0
  const sellPrice = (product_price - price_discount) * qty

  const plusQty = () => {
    setQty(qty + 1)
  }

  const minQty = () => {
    if (qty === 1) {
      return
    }
    setQty(qty - 1)
  }

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(discount?.toString() || '0'))
    return discountType === 'decimal' ? formatRupiah(inNum ?? 0) : discount
  }, [discount, discountType])


  const handleDiscount = (e) => {
    let value = parseFloat(e.target.value?.replaceAll('.', ''))
    let price = value
    if (price) {
      try {
        const product_price = (varianSelected?.price! ?? 0)
        if (price > product_price) {
          price = product_price
        }
      } catch (error) {
        price = 0
      }
    } else {
      price = 0
    }

    const percent = value > 100 ? 100 : value

    setDiscount(discountType === 'percent' ? percent : price)
  }

  const handleDiscountType = (type: string) => {

    setDiscountType(type)

    if (type === 'percent') {

      if (discount > 100) {
        setDiscount(0)
      }

    } else {

      setDiscount(0)

    }

  }

  const handleSave = () => {

    let randomNumber = Math.floor(Math.random() * 100) + 1

    if (cart?.id) {
      randomNumber = cart?.id
    }

    const cart_data = {
      id: randomNumber,
      sku: cart?.sku,
      product_id: cart?.product_id,
      qty: qty,
      discount: discount ?? 0,
      discount_type: discountType,
      product_price: varianSelected?.price,
      product: cart?.product,
      cart_product_name: cart?.cart_product_name,
      variant: varianSelected,
      remarks: note
    }
    method_cart_data(cart_data)
    set_cart(undefined!)
  }

  useEffect(() => {
    if (cart) {
      setVariantSelected(cart?.variant)
      set_variant_selected(cart?.variant)
      setQty(cart?.qty ?? 1)
      setNote(cart?.remarks!)
      setDiscountType(cart.discount_type ?? 'percent')
      setDiscount(cart.discount ?? 0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <ModalProvider>
      <div className='row'>
        <div className='col-12'>
          <div className='mb-5'>
            <label htmlFor='name' className='form-label col-12'>
              Variant
            </label>
            <div className=''>
              {cart?.product?.combination?.map((itemCombination) => (
                itemCombination.variant.map((item) => (
                  <span
                    onClick={() => {
                      item.sku = itemCombination.sku
                      item.price = !itemCombination?.price || itemCombination?.price?.length === 0 ? 0 : itemCombination.price![0]?.price
                      item.price_combination = !itemCombination?.price || itemCombination?.price?.length === 0 ? null : itemCombination.price![0]
                      setVariantSelected(item)
                      set_variant_selected(item)
                      setDiscountType(item?.price_combination?.discount_type ?? 'percent')
                      setDiscount(parseFloat(item?.price_combination?.discount ?? 0))
                    }}
                    className={`badge ${(varianSelected?.product_variant_id ?? '')! === item.product_variant_id ? 'badge-light-success' : ''} border border-success rounded-4 fs-8 fw-bold px-4 py-3 cursor-pointer`}>
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}{' : '}{item.variant}
                  </span>
                  // <div className='col-3'>
                  //   <button
                  //     type='button'
                  //     className={`btn ${(varianSelected?.product_variant_id ?? '')! === item.product_variant_id ?
                  //       'btn-primary' : 'btn-outline btn-outline-primary'}`}
                  //     onClick={() => {
                  //       item.sku = itemCombination.sku
                  //       item.price = !itemCombination?.price || itemCombination?.price?.length === 0 ? 0 : itemCombination.price![0]?.price
                  //       item.price_combination = !itemCombination?.price || itemCombination?.price?.length === 0 ? null : itemCombination.price![0]
                  //       setVariantSelected(item)
                  //       set_variant_selected(item)
                  //       setDiscountType(item?.price_combination?.discount_type ?? 'percent')
                  //       setDiscount(parseFloat(item?.price_combination?.discount ?? 0))
                  //     }}>
                  //     {item.type.charAt(0).toUpperCase() + item.type.slice(1)}{' : '}{item.variant}
                  //   </button>
                  // </div>
                ))
              ))}
            </div>
          </div>
        </div>
        <div className='col-12'>
          <div className='mb-5'>
            <label htmlFor='name' className='form-label'>
              Quantity
            </label>
            <div className='row align-items-center gap-1'>
            <div className='col-7'>
                <input
                  type='number'
                  id='qty'
                  className='form-control form-control-solid'
                  value={qty}
                  defaultValue={1}
                  onChange={handleDiscount}
                />
              </div>
              <div className='col-2'>
              <button
                  type='button'
                  className='btn btn-icon btn-sm btn-outline btn-outline-success btn-icon-gray-400 w-100'
                  data-kt-dialer-control='decrease'
                  onClick={minQty}
                >
                  <i className='ki-duotone ki-minus fs-3x' />
                </button>
                </div>
                <div className='col-2'>
              <button
                  type='button'
                  className='btn btn-icon btn-sm btn-outline btn-outline-success btn-icon-gray-400 w-100'
                  data-kt-dialer-control='increase'
                  onClick={plusQty}
                >
                  <i className='ki-duotone ki-plus fs-3x' />
                </button>
                </div>
            </div>
          </div>
        </div>
        <div className='col-12'>
          <div className='mb-5'>
            <label htmlFor='name' className='form-label'>
              Discount
            </label>
            <div className='row align-items-center'>
              <div
                className={`col-1 btn ${discountType === 'percent' ? 'btn-icon-primary' : 'btn-icon-gray-400'
                  } col-1 cursor-pointer me-3`}
                onClick={() => handleDiscountType('percent')}
              >
                <i className='ki-solid ki-percentage fs-3x'></i>
              </div>
              <div
                className={`col-1 btn ${discountType === 'decimal' ? 'btn-icon-primary' : 'btn-icon-gray-400'
                  } col-1 cursor-pointer me-3`}
                onClick={() => handleDiscountType('decimal')}
              >
                <i className='ki-solid ki-dollar fs-3x'></i>
              </div>
              <div className='col-12'>
                <input
                  type='number'
                  id='discount'
                  className='form-control form-control-solid'
                  placeholder='0'
                  value={getValue}
                  onChange={handleDiscount}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='col-12 mb-5'>
          <label htmlFor='sell-price' className='form-label'>
            Sell Price
          </label>
          <input
            type='text'
            id='sell-price'
            className='form-control form-control-solid'
            placeholder='-'
            value={formatRupiah(sellPrice)}
            readOnly
          />
        </div>
        <div className='col-12 mb-5'>
          <label htmlFor='note' className='form-label'>
            Note
          </label>
          <input
            type='text'
            id='note'
            className='form-control form-control-solid'
            placeholder='-'
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        <div className='col-12'>
          <div className='row'>
            <div className='col-12'>
              <div className='d-flex w-100'>
                <button className={`btn btn-primary w-100`} disabled={!varianSelected} onClick={handleSave}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalProvider>
  )
}

export default CartEditForm
