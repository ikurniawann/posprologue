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
import moment from 'moment'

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
    accessor: 'stock_opname_number',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.stock_opname_number}</label>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Outlet' className='min-w-125px pb-3' />
    ),
    id: 'outlet_name',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.outlet_name}</label>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Created By' className='min-w-125px pb-3' />
    ),
    id: 'created_by',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.created_by_name}</label>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Date' className='min-w-125px pb-3' />
    ),
    id: 'stock_opname_date',
    Cell: ({ ...props }) => (
      <label>{moment(props.data[props.row.index]?.stock_opname_date).format("DD MMMM YYYY")}</label>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Remarks' className='min-w-125px pb-3' />
    ),
    id: 'remark',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.remark}</label>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Status' className='min-w-125px pb-3' />
    ),
    id: 'status',
    Cell: ({...props}) => {
      const status = props.data[props.row.index]?.stock_opname_status.toLowerCase()
      let statusBadge
      switch (status) {
        case 'rejected':
          statusBadge = 'badge badge-danger'
          break
        case 'finished':
          statusBadge = 'badge badge-success'
          break
        case 'waiting for approval':
          statusBadge = 'badge badge-warning'
          break
        case 'draft':
          statusBadge = 'badge badge-light'
          break
        default:
          statusBadge = 'badge badge-warning'
          break
      }
      return <span className={statusBadge}>{props.data[props.row.index]?.stock_opname_status}</span>
    },
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Action' className='w-125px pb-3' />
    ),
    id: 'Quantity',
    Cell: ({ ...props }) => (
      <ProductActionsCell id={props.data[props.row.index].guid} status={props.data[props.row.index].stock_opname_status} />
    ),
  },
]

export { productsColumns }
