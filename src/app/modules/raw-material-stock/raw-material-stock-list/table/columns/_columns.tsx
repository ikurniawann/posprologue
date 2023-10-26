// @ts-nocheck
import { Column } from 'react-table'
import { ProductInfoCell } from './ProductInfoCell'
import { ProductSelectionCell } from './ProductSelectionCell'
import { ProductCustomHeader } from './ProductCustomHeader'
import { Product } from '../../core/_models'
import { ProductSelectionHeader } from './ProductSelectionHeader'
import { ProductActionsCell } from './ProductActionsCell'
import { ProductCategoryCell } from './ProductCategoryCell'
import { ProductDescriptionCell } from './ProductDescriptionCell'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'

const productsColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <ProductCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      console.log({ props })
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Name' className='min-w-125px pb-3' />
    ),
    accessor: 'name',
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
      <ProductCustomHeader tableProps={props} title='Code' className='min-w-125px pb-3' />
    ),
    id: 'variant',
    Cell: ({ ...props }) => (
      <div
        className='border-bottom-dashed w-100 py-3 d-flex flex-column'
        style={{ borderColor: '#ccc', borderWidth: '1px' }}
      >
        <span>BAR-00{props.row.index + 1}</span>
        <span className='text-muted'>SKU-00{props.row.index + 1}</span>
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Price' className='min-w-125px pb-3' />
    ),
    id: 'Sell Price',
    Cell: ({ ...props }) => (
      <span>Rp. 105.000 / ml</span>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Stock' className='min-w-125px pb-3' />
    ),
    id: 'Quantity',
    Cell: ({ ...props }) => (
      <span>345 ml</span>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Status Stock' className='min-w-125px pb-3' />
    ),
    id: 'Status Stock',
    Cell: ({ ...props }) => {
      const isBelow = props.row.index < 4
      return <div
        className={`badge text-${isBelow? 'danger' : 'success'} bg-light-${isBelow? 'danger' : 'success'}`}>
        {isBelow? 'Below Minimum' : 'Normal'}
      </div>
    },
  },
]

export { productsColumns }
