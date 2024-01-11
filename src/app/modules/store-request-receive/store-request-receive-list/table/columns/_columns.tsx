import { Column } from 'react-table'
import { StoreRequestReceive } from '../../../core/_models'
import { StoreRequestReceiveActionsCell } from './StoreRequestReceiveActionCell'
import { StoreRequestReceiveCustomHeader } from './StoreRequestReceiveCustomHeader'
import { StoreRequestReceiveDateCell } from './StoreRequestReceiveDateCell'
import { StoreRequestReceiveNumberCell } from './StoreRequestReceiveNumberCell'
import { StoreRequestReceiveOutletCell } from './StoreRequestReceiveOutletCell'
import { StoreRequestReceiveReceiveDateCell } from './StoreRequestReceiveReceiveDateCell'
import { StoreRequestReceiveStatusCell } from './StoreRequestReceiveStatusCell'
import { StoreRequestReceiveTransferDateCell } from './StoreRequestReceiveTransferDateCell'
import { StoreRequestDateCell } from './StoreRequestDateCell'

const storeRequestReceiveColumns: ReadonlyArray<Column<StoreRequestReceive>> = [
  {
    Header: (props) => <StoreRequestReceiveCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <StoreRequestReceiveCustomHeader tableProps={props} title='Store Request Number' />
    ),
    id: 'store_request_number',
    Cell: (props) => {
      return <StoreRequestReceiveNumberCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestReceiveCustomHeader tableProps={props} title='Outlet Request' />
    ),
    id: 'outlet_request',
    Cell: (props) => {
      return <StoreRequestReceiveOutletCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestReceiveCustomHeader tableProps={props} title='Request Date' />,
    id: 'request_date',
    Cell: (props) => {
      return <StoreRequestDateCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestReceiveCustomHeader tableProps={props} title='Transfer Date' />,
    id: 'transfer_date',
    Cell: (props) => {
      return <StoreRequestReceiveTransferDateCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestReceiveCustomHeader tableProps={props} title='Receive Date' />,
    id: 'receive_date',
    Cell: (props) => {
      return <StoreRequestReceiveDateCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestReceiveCustomHeader tableProps={props} title='Status' />,
    id: 'status',
    Cell: (props) => {
      return <StoreRequestReceiveStatusCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestReceiveCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <StoreRequestReceiveActionsCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_store_request}
      />
    ),
  },
]

export { storeRequestReceiveColumns }

