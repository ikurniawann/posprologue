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
import {ProductByVariant} from '../../../core/_models'
import {ProductNameCell} from './ProductNameCell'
import {ProductVariantCell} from './ProductVariantCell'
import {ProductBarcodeCell} from './ProductBarcodeCell'
import {ProductPriceCell} from './ProductPriceCell'
import {ProductHppCell} from './ProductHppCell'
import {ProductDiscountCell} from './ProductDiscountCell'
import {ProductSellPriceCell} from './ProductSellPriceCell'
import {ProductMinimalStockCell} from './ProductMinimalStockCell'

const productsColumns: ReadonlyArray<Column<ProductByVariant>> = [
  {
    Header: (props) => <ProductCustomHeader tableProps={props} title='No' className='pb-3' />,
    accessor: 'num',
    enableRowSpan: true,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Product' className='min-w-125px pb-3' />
    ),
    accessor: 'name',
    enableRowSpan: true,
    Cell: (props) => <ProductNameCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Category' className='min-w-125px pb-3' />
    ),
    accessor: 'category',
    enableRowSpan: true,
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
      <ProductCustomHeader tableProps={props} title='HPP' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'hpp',
    Cell: ({...props}) => <ProductHppCell product={props.data[props.row.index]} />,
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
      <ProductCustomHeader
        tableProps={props}
        title='Minimal Stock'
        className='min-w-125px pb-3 ps-3'
      />
    ),
    id: 'minimal_stock',
    Cell: ({...props}) => <ProductMinimalStockCell product={props.data[props.row.index]} />,
  },
]

export {productsColumns}
