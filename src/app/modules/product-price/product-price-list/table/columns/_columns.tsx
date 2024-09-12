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
import {ProductShowCell} from './ProductShowCell'
import { ProductFavoriteCell } from './ProductFavoriteCell'
import { useQueryRequest } from '../../../core/QueryRequestProvider'

const productsColumns: ReadonlyArray<Column<ProductByVariant>> = [
  {
    Header: (props) => <ProductCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 25}</label>
    },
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
    Header: (props) => <ProductCustomHeader tableProps={props} title='Collection' className='pb-3' />,
    accessor: 'id',
    enableRowSpan: true,
    Cell: (props) => <ProductFavoriteCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader
        tableProps={props}
        title='Code'
        className='min-w-125px pb-3 ps-3'
      />
    ),
    id: 'code',
    Cell: ({...props}) => <ProductVariantCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Price' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'sell_price',
    Cell: ({...props}) => <ProductPriceCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ProductActionsCell product={props.data[props.row.index]} />,
  },
]

export {productsColumns}
