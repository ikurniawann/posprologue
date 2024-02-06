// @ts-nocheck
import { Column } from 'react-table'
import { RawMaterialStockOpnameApprovalCustomHeader } from './RawMaterialStockOpnameApprovalCustomHeader'
import { Product } from '../../core/_models'
import { RawMaterialStockOpnameApprovalActionsCell } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-approval-list/table/columns/RawMaterialStockOpnameApprovalActionsCell'
import moment from 'moment'

const rawMaterialStockOpnameApprovalColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <RawMaterialStockOpnameApprovalCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameApprovalCustomHeader tableProps={props} title='ID' className='min-w-125px pb-3' />
    ),
    accessor: 'stock_opname_number',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.request_value_data?.stock_opname_number}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameApprovalCustomHeader tableProps={props} title='Outlet' className='min-w-125px pb-3' />
    ),
    id: 'outlet_name',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.request_value_data?.outlet_name}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameApprovalCustomHeader tableProps={props} title='Created By' className='min-w-125px pb-3' />
    ),
    id: 'created_by',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.user_requester?.name}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameApprovalCustomHeader tableProps={props} title='Date' className='min-w-125px pb-3' />
    ),
    id: 'stock_opname_date',
    Cell: ({ ...props }) => (
      <label>{moment(props.data[props.row.index]?.request_value_data?.stock_opname_date).format("DD MMMM YYYY")}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameApprovalCustomHeader tableProps={props} title='Remarks' className='min-w-125px pb-3' />
    ),
    id: 'remark',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.request_value_data?.remark}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameApprovalCustomHeader tableProps={props} title='Status' className='min-w-125px pb-3' />
    ),
    id: 'status',
    Cell: ({...props}) => {
      const status = props.data[props.row.index]?.status?.toLowerCase()
      let statusBadge
      switch (status) {
        case 'rejected':
          statusBadge = 'badge badge-danger'
          break
        case 'finished':
          statusBadge = 'badge badge-success'
          break
        case 'approved':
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
      return <span className={statusBadge}>{props.data[props.row.index]?.status}</span>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameApprovalCustomHeader tableProps={props} title='Action' className='w-125px pb-3' />
    ),
    id: 'id',
    Cell: ({ ...props }) => (
      <RawMaterialStockOpnameApprovalActionsCell id={props.data[props.row.index]?.id} status={props.data[props.row.index]?.status} />
    ),
  },
]

export { rawMaterialStockOpnameApprovalColumns }
