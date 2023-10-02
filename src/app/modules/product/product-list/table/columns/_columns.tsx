// @ts-nocheck
import {Column} from 'react-table'
import {ProductInfoCell} from './ProductInfoCell'
import {ProductSelectionCell} from './ProductSelectionCell'
import {ProductCustomHeader} from './ProductCustomHeader'
import {Product} from '../../core/_models'
import {ProductSelectionHeader} from './ProductSelectionHeader'
import {ProductActionsCell} from './ProductActionsCell'

const productsColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <ProductSelectionHeader tableProps={props} />,
    id: 'selection',
    Cell: ({...props}) => <ProductSelectionCell id={props.data[props.row.index].id} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Photo' className='min-w-125px' />
    ),
    id: 'photo',
    Cell: ({...props}) => <ProductInfoCell user={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Category' className='min-w-125px' />
    ),
    accessor: 'category',
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Brand' className='min-w-125px' />
    ),
    accessor: 'brand',
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Description' className='min-w-125px' />
    ),
    accessor: 'description',
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ProductActionsCell id={props.data[props.row.index].id} />,
  },
]

export {productsColumns}
