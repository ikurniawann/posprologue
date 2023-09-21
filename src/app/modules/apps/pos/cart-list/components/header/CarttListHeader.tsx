import { useCartContext } from "../../core/CartProvider";

const CartListHeader = () => {
  const {remove_data} = useCartContext()

  const deleteAll = () => {
    remove_data(null!);
}

  return (
    <div className='card-header pt-5'>
      <h3 className='card-title fw-bold text-gray-800 fs-2qx'>Current Order</h3>
      <div className='card-toolbar'>
        <div className='btn btn-light-primary fs-4 fw-bold py-4' onClick={deleteAll}>
          Clear All
        </div>
      </div>
    </div>
  )
}

export { CartListHeader }
