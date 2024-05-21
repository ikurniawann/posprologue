// @ts-nocheck
import {Column} from 'react-table'
import {ProductInfoCell} from './ProductInfoCell'
import {ProductSelectionCell} from './ProductModifierSelectionCell'
import {ProductCategoryCell, ProductModifierStatusCell} from './ProductModifierStatusCell'
import {ProductDescriptionCell} from './ProductModifierDescriptionCell'
import { ProductModifier } from '@/app/modules/product-modifier/core/_models'
import { ProductModifierCustomHeader } from '@/app/modules/product-modifier/product-modifier-list/table/columns/ProductModifierCustomHeader'
import { ProductModifierActionsCell } from '@/app/modules/product-modifier/product-modifier-list/table/columns/ProductModifierActionsCell'

const productModifiersColumns: ReadonlyArray<Column<ProductModifier>> = [
  {
    Header: (props) => <ProductModifierCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <ProductModifierCustomHeader tableProps={props} title='Modifier' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <ProductModifierCustomHeader tableProps={props} title='Detail' className='min-w-125px' />
    ),
    accessor: 'detail',
  },
  {
    Header: (props) => (
      <ProductModifierCustomHeader tableProps={props} title='Product' className='min-w-125px' />
    ),
    accessor: 'product',
  },
  {
    Header: (props) => (
      <ProductModifierCustomHeader tableProps={props} title='Status' className='min-w-125px' />
    ),
    id: 'is_active',
    Cell: ({...props}) => <ProductModifierStatusCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductModifierCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ProductModifierActionsCell id={props.data[props.row.index].id} />,
  },
]

export {productModifiersColumns}
