import { Supplier } from '@/app/modules/raw-material-supplier/core/_models'
import { Column } from 'react-table'
import { StoreRequestTransferActionsCell } from './StoreRequestTransferActionCell'
import { StoreRequestTransferCustomHeader } from './StoreRequestTransferCustomHeader'
import { StoreRequestTransferDateCell } from './StoreRequestTransferDateCell'
import { StoreRequestTransferNumberCell } from './StoreRequestTransferNumberCell'
import { StoreRequestTransferOutletRequestCell } from './StoreRequestTransferOutletRequestCell'
import { StoreRequestTransferOutletSourceCell } from './StoreRequestTransferOutletSourceCell'
import { StoreRequestTransferRequestDateCell } from './StoreRequestTransferRequestDateCell'
import { StoreRequestTransferStatusCell } from './StoreRequestTransferStatusCell'

const transferColumns: ReadonlyArray<Column<Supplier>> = [
  {
    Header: (props) => <StoreRequestTransferCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      //   return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader tableProps={props} title='StoreRequestTransfer Number' />
    ),
    id: 'StoreRequestTransferNumber',
    Cell: ({...props}) => <StoreRequestTransferNumberCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader tableProps={props} title='Outlet Request' />
    ),
    id: 'outletRequest',
    Cell: ({...props}) => (
      <StoreRequestTransferOutletRequestCell data={props.data[props.row.index]} />
    ),
  },
  {
    Header: (props) => <StoreRequestTransferCustomHeader tableProps={props} title='Request Date' />,
    id: 'requestDate',
    Cell: ({...props}) => (
      <StoreRequestTransferRequestDateCell data={props.data[props.row.index]} />
    ),
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader tableProps={props} title='Outlet Source' />
    ),
    id: 'outletSource',
    Cell: ({...props}) => (
      <StoreRequestTransferOutletSourceCell data={props.data[props.row.index]} />
    ),
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader tableProps={props} title='StoreRequestTransfer Date' />
    ),
    id: 'transferDate',
    Cell: ({...props}) => <StoreRequestTransferDateCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <StoreRequestTransferCustomHeader tableProps={props} title='Status' />,
    id: 'status',
    Cell: ({...props}) => <StoreRequestTransferStatusCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <StoreRequestTransferCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <StoreRequestTransferActionsCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_transfer}
      />
    ),
  },
]

export { transferColumns }

