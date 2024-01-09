import { Column } from 'react-table'
import { StoreRequest } from '../../../core/_models'
import { StoreRequestActionsCell } from './StoreRequestActionsCell'
import { StoreRequestCustomHeader } from './StoreRequestCustomHeader'
import { StoreRequestDateCell } from './StoreRequestDateCell'
import { StoreRequestNumberCell } from './StoreRequestNumberCell'
import { StoreRequestOutletCell } from './StoreRequestOutletCell'
import { StoreRequestStatusCell } from './StoreRequestStatusCell'
import { StoreRequestTransferDateCell } from './StoreRequestTransferDateCell'

const storeRequestColumns: ReadonlyArray<Column<StoreRequest>> = [
  {
    Header: (props) => <StoreRequestCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => <StoreRequestCustomHeader tableProps={props} title='Store Request Number' />,
    id: 'store_request_number',
    Cell: (props) => {
      return <StoreRequestNumberCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestCustomHeader tableProps={props} title='Outlet Request' />,
    id: 'outlet_request',
    Cell: (props) => {
      return <StoreRequestOutletCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestCustomHeader tableProps={props} title='Request Date' />,
    id: 'request_date',
    Cell: (props) => {
      return <StoreRequestDateCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestCustomHeader tableProps={props} title='Transfer Date' />,
    id: 'transfer_date',
    Cell: (props) => {
      return <StoreRequestTransferDateCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <StoreRequestCustomHeader tableProps={props} title='Status' />,
    id: 'status',
    Cell: (props) => {
      return <StoreRequestStatusCell po={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <StoreRequestCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <StoreRequestActionsCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_store_request}
        storeRequest={props.data[props.row.index]}
      />
    ),
  },
]

export { storeRequestColumns }

