// @ts-nocheck
import {Column} from 'react-table'
import {ProductInfoCell} from './ProductInfoCell'
import {ProductSelectionCell} from './ProductSelectionCell'
import {ProductCustomHeader} from './ProductCustomHeader'
import {Product} from '../../core/_models'
import {ProductSelectionHeader} from './ProductSelectionHeader'
import {ProductActionsCell} from './ProductActionsCell'
import {ProductCategoryCell} from './ProductCategoryCell'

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
    id: 'image_thumbnail_url',
    Cell: ({...props}) => <ProductInfoCell product={props.data[props.row.index]} />,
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
    id: 'category',
    Cell: ({...props}) => <ProductCategoryCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Brand' className='min-w-125px' />
    ),
    // accessor: 'brand',
    id: 'brand',
    Cell: ({props}) => {
      return <></>
    },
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
