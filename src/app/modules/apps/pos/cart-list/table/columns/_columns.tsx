

import { Column } from 'react-table'
import { CartProductNameCell } from './CartProductNameCell'
import { Cart } from '../../core/_models'
import { CartPriceCell } from './CartPriceCell'
import { CartRemoveCell } from './CartRemoveCell'
import { CartQtyCell } from './CartQtyCell'

const cartColumns: ReadonlyArray<Column<Cart>> = [
  {
    Header: (props) => <th className='w-50px' />,
    id: 'cart_qty',
    Cell: ({ ...props }) => <CartQtyCell cart={props.data[props.row.index]} qty={props.data[props.row.index].qty} />,
  },
  {
    Header: (props) => <th className='w-175px' />,
    id: 'cart_product_name',
    Cell: ({ ...props }) => <CartProductNameCell cart={props.data[props.row.index]} cart_product_name={props.data[props.row.index].cart_product_name} />,
  },
  {
    Header: (props) => <th className='w-60px' />,
    id: 'cart_price',
    Cell: ({ ...props }) => <CartPriceCell cart={props.data[props.row.index]} cart_price={(props.data[props.row.index].product_price! - (props.data[props.row.index].discount! ?? 0)) * props.data[props.row.index].qty!} cart_price_discount={props.data[props.row.index].discount! > 0? props.data[props.row.index].product_price! * props.data[props.row.index].qty! : 0} />,
  },
  {
    Header: (props) => <th className='w-20px' />,
    id: 'remove',
    Cell: ({ ...props }) => <CartRemoveCell cart={props.data[props.row.index]} />,
  },
]

export { cartColumns }
