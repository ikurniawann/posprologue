import { Column } from 'react-table'
import { StoreRequestApproval } from '../../../core/_models'
import { StoreRequestApprovalActionsCell } from './StoreRequestApprovalActionsCell'
import { StoreRequestApprovalCustomHeader } from './StoreRequestApprovalCustomHeader'
import { StoreRequestApprovalNumberCell } from './StoreRequestApprovalNumberCell'
import { StoreRequestApprovalOutletCell } from './StoreRequestApprovalOutletCell'
import { StoreRequestApprovalRequestDateCell } from './StoreRequestApprovalRequestDateCell'
import { StoreRequestApprovalStatusCell } from './StoreRequestApprovalStatusCell'
import { StoreRequestApprovalTransferDateCell } from './StoreRequestApprovalTransferDateCell'

const storeRequestApprovalColumns: ReadonlyArray<Column<StoreRequestApproval>> = [
  {
    Header: (props) => <StoreRequestApprovalCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <StoreRequestApprovalCustomHeader tableProps={props} title='Store Request Number' />
    ),
    id: 'store_request_number',
    Cell: (props) => {
      return <StoreRequestApprovalNumberCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestApprovalCustomHeader tableProps={props} title='Outlet Request' />
    ),
    id: 'outlet_request',
    Cell: (props) => {
      return <StoreRequestApprovalOutletCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestApprovalCustomHeader tableProps={props} title='Request Date' />,
    id: 'request_date',
    Cell: (props) => {
      return <StoreRequestApprovalRequestDateCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestApprovalCustomHeader tableProps={props} title='Transfer Date' />
    ),
    id: 'transfer_date',
    Cell: (props) => {
      return <StoreRequestApprovalTransferDateCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestApprovalCustomHeader tableProps={props} title='Status' />,
    id: 'status',
    Cell: (props) => {
      return <StoreRequestApprovalStatusCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestApprovalCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <StoreRequestApprovalActionsCell
        id={props.data[props.row.index].id}
        status={props.data[props.row.index].status_store_request}
      />
    ),
  },
]

export { storeRequestApprovalColumns }

