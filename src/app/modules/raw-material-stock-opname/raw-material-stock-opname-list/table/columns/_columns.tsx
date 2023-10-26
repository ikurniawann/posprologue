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
    Cell: ({ ...props }) => <ProductCategoryCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Code' className='min-w-125px pb-3' />
    ),
    id: 'variant',
    Cell: ({ ...props }) => (
      <div className='w-100 py-3 d-flex flex-column'>
        <span>BAR-002</span>
        <span className='text-muted'>SKU-002</span>
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Price' className='min-w-125px pb-3' />
    ),
    id: 'Sell Price',
    Cell: ({ ...props }) => (
      <span>Rp. 105.000</span>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Stock' className='min-w-125px pb-3' />
    ),
    id: 'Stock',
    Cell: ({ ...props }) => (
      <div className='w-100 py-3 d-flex align-items-center' style={{ flex: 1 }}>
        105 ml
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Input Actual Stock' className='min-w-125px pb-3' />
    ),
    id: 'Quantity',
    Cell: ({ ...props }) => (
      <div class="input-group">
        <input type="text" class="form-control" placeholder="" aria-label="" aria-describedby="basic-addon2" />
        <span class="input-group-text" id="basic-addon2">ml</span>
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Reason' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'Reason',
    Cell: ({ ...props }) => (
      <div class="input-group ms-3">
        <input type="text" class="form-control" placeholder="" aria-label="" aria-describedby="basic-addon2" />
      </div>
    ),
  },
]

export { productsColumns }
