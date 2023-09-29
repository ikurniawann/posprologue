import { useCartContext } from "../../core/CartProvider"

const CartEditModalHeader = () => {
  const {cart} = useCartContext()

  return (
    <div className='modal-header'>
      {/* begin::Modal title */}
      <h2 className='fw-bolder'>{cart?.cart_product_name}</h2>
      {/* end::Modal title */}
    </div>
  )
}

export {CartEditModalHeader}
