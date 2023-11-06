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
      <ProductCustomHeader tableProps={props} title='ID' className='min-w-125px pb-3' />
    ),
    accessor: 'name',
    Cell: ({ ...props }) => (
      <span>SK-12345</span>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Outlet' className='min-w-125px pb-3' />
    ),
    id: 'category',
    Cell: ({ ...props }) => (
      <span>RA Suite Simatupang</span>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Created By' className='min-w-125px pb-3' />
    ),
    id: 'variant',
    Cell: ({ ...props }) => (
      <span>Admin</span>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Date' className='min-w-125px pb-3' />
    ),
    id: 'Sell Price',
    Cell: ({ ...props }) => (
      <span>30 November 2023</span>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Remarks' className='min-w-125px pb-3' />
    ),
    id: 'Stock',
    Cell: ({ ...props }) => (
      <div className='w-100 py-3 d-flex align-items-center' style={{ flex: 1 }}>
        105
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Status' className='min-w-125px pb-3' />
    ),
    id: 'status',
    Cell: ({...props}) => {
      const status = 'finished'
      let statusBadge
      switch (status) {
        case 'rejected':
          statusBadge = <span className='badge badge-danger'>Rejected</span>
          break
        case 'finished':
          statusBadge = <span className='badge badge-success'>Finished</span>
          break
        case 'waiting for approval':
          statusBadge = <span className='badge badge-warning'>Waiting for Approval</span>
          break
        default:
          statusBadge = <span className='badge badge-warning'>Draft</span>
          break
      }
      return statusBadge
    },
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Action' className='w-125px pb-3' />
    ),
    id: 'Quantity',
    Cell: ({ ...props }) => (
      <ProductActionsCell id={props.data[props.row.index].guid} />
      // <div class="input-group">
      //   <input type="text" class="form-control" placeholder="" aria-label="" aria-describedby="basic-addon2" />
      //   <span class="input-group-text" id="basic-addon2">ml</span>
      // </div>
    ),
  },
  // {
  //   Header: (props) => (
  //     <ProductCustomHeader tableProps={props} title='Reason' className='min-w-125px pb-3 ps-3' />
  //   ),
  //   id: 'Reason',
  //   Cell: ({ ...props }) => (
  //     <div class="input-group ms-3">
  //       <input type="text" class="form-control" placeholder="" aria-label="" aria-describedby="basic-addon2" />
  //     </div>
  //   ),
  // },
]

export { productsColumns }
