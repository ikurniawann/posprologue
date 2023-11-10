import {Column} from 'react-table'
import {TransferDummy} from '../../../core/_models'
import {TransferCustomHeader} from './TransferCustomHeader'
import {TransferActionsCell} from './TransferActionCell'
import {TransferNumberCell} from './TransferNumberCell'
import {TransferOutletRequestCell} from './TransferOutletRequestCell'
import {TransferRequestDateCell} from './TransferRequestDateCell'
import {TransferOutletSourceCell} from './TransferOutletSourceCell'
import {TransferDateCell} from './TransferDateCell'
import {TransferStatusCell} from './TransferStatusCell'
import {TransferReceiveDateCell} from './TransferReceiveDate'
import {TransferOutletDestinationCell} from './TransferOutletDestinationCell'

const transferColumns: ReadonlyArray<Column<TransferDummy>> = [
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
    Header: (props) => <TransferCustomHeader tableProps={props} title='Transfer Date' />,
    id: 'outletReceive',
    Cell: ({...props}) => <TransferOutletDestinationCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <TransferCustomHeader tableProps={props} title='Transfer Date' />,
    id: 'receiveDate',
    Cell: ({...props}) => <TransferReceiveDateCell data={props.data[props.row.index]} />,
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
    Cell: ({...props}) => <TransferActionsCell id={props.data[props.row.index].id} />,
  },
]

export {transferColumns}
