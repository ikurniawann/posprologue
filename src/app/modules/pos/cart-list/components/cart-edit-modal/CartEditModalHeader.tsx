import { formatRupiah } from "@/app/utils"
import { useCartContext } from "../../core/CartProvider"
import { KTIcon } from "@/_metronic/helpers"

const CartEditModalHeader = () => {
  const {cart, set_cart, variant_selected} = useCartContext()

  return (
    <div className='modal-header'>
      {/* begin::Modal title */}
      <div className="row">
        <h2 className='col-12 fw-bolder'>{cart?.cart_product_name}</h2>
        {variant_selected?.price && <h4 className='fw-bolder px-4'>Rp {formatRupiah(variant_selected?.price ?? 0)}</h4>} 
      </div>
      <div
        className='btn btn-icon btn-sm btn-active-icon-primary'
        data-kt-users-modal-action='close'
        onClick={()=> set_cart(undefined!)}
        style={{cursor: 'pointer'}}
      >
        <KTIcon iconName='cross' className='fs-1' />
      </div>
      
      {/* end::Modal title */}
    </div>
  )
}

export {CartEditModalHeader}
