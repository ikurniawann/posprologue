import { Supplier } from '@/app/modules/raw-material-supplier/core/_models'
import { Column } from 'react-table'
import { TransferActionsCell } from './TransferActionCell'
import { TransferCustomHeader } from './TransferCustomHeader'
import { TransferDateCell } from './TransferDateCell'
import { TransferNumberCell } from './TransferNumberCell'
import { TransferOutletDestinationCell } from './TransferOutletDestinationCell'
import { TransferOutletRequestCell } from './TransferOutletRequestCell'
import { TransferOutletSourceCell } from './TransferOutletSourceCell'
import { TransferReceivedDateCell } from './TransferReceiveDateCell'
import { TransferRequestDateCell } from './TransferRequestDateCell'
import { TransferStatusCell } from './TransferStatusCell'

const transferColumns: ReadonlyArray<Column<Supplier>> = [
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      //   return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Transfer Number' />,
    id: 'transferNumber',
    Cell: ({...props}) => <TransferNumberCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Outlet Request' />,
    id: 'outletRequest',
    Cell: ({...props}) => <TransferOutletRequestCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Request Date' />,
    id: 'requestDate',
    Cell: ({...props}) => <TransferRequestDateCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Outlet Source' />,
    id: 'outletSource',
    Cell: ({...props}) => <TransferOutletSourceCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Transfer Date' />,
    id: 'transferDate',
    Cell: ({...props}) => <TransferDateCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Outlet Destination' />,
    id: 'outletDestination',
    Cell: ({...props}) => <TransferOutletDestinationCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Receive Date' />,
    id: 'receivedDate',
    Cell: ({...props}) => <TransferReceivedDateCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Status' />,
    id: 'status',
    Cell: ({...props}) => <TransferStatusCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <TransferCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <TransferActionsCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_transfer}
      />
    ),
  },
]

export { transferColumns }

