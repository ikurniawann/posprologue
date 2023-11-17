// @ts-nocheck
import {Column} from 'react-table'
import {ProductInfoCell} from './ProductInfoCell'
import {ProductSelectionCell} from './ProductSelectionCell'
import {ProductCustomHeader} from './ProductCustomHeader'
import {Product} from '../../core/_models'
import {ProductSelectionHeader} from './ProductSelectionHeader'
import {ProductActionsCell} from './ProductActionsCell'
import {ProductCategoryCell} from './ProductCategoryCell'
import {ProductDescriptionCell} from './ProductDescriptionCell'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {ProductVariantCell} from './ProductVariantCell'
import {ProductBarcodeCell} from './ProductBarcodeCell'
import {ProductSellPriceCell} from './ProductCellPriceCell'
import {ProductSellQuantityCell} from './ProductCellQuantityCell'
import {ProductNameCell} from './ProductNameCell'
import {ProductPriceCell} from './ProductPriceCell'
import {ProductDiscountCell} from './ProductDiscountCell'

const productsColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <ProductCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Product' className='min-w-125px pb-3' />
    ),
    id: 'name',
    Cell: (props) => <ProductNameCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Category' className='min-w-125px pb-3' />
    ),
    id: 'category',
    Cell: ({...props}) => <ProductCategoryCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Variant' className='min-w-125px pb-3' />
    ),
    id: 'variant',
    Cell: ({...props}) => {
      const product = props.data[props.row.index]
      return <ProductVariantCell product={product} />
    },
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Barcode' className='min-w-125px pb-3' />
    ),
    id: 'barcode',
    Cell: ({...props}) => <ProductBarcodeCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Price' className='min-w-125px pb-3' />
    ),
    id: 'price',
    Cell: ({...props}) => <ProductPriceCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Discount' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'discount',
    Cell: ({...props}) => <ProductDiscountCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Sell Price' className='min-w-125px pb-3' />
    ),
    id: 'sell_price',
    Cell: ({...props}) => <ProductSellPriceCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Quantity' className='min-w-125px pb-3' />
    ),
    id: 'quantity',
    Cell: ({...props}) => <ProductSellQuantityCell product={props.data[props.row.index]} />,
  },
]

export {productsColumns}
