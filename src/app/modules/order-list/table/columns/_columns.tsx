import {Column} from 'react-table'
import moment from 'moment'
import {OrderActionsCell} from './OrderActionsCell'
import {Order} from '../../../apps/book-order/core/_models'

const orderListColumns: ReadonlyArray<Column<Order>> = [
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Tanggal Treatment</div>
      </th>
    ),
    id: 'booking_date',
    Cell: ({...props}) => (
      <td>
        <div className='px-5'>{moment(props.row.original.booking_date).format('DD MMMM yyyy')}</div>
      </td>
    ),
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Jam Treatment</div>
      </th>
    ),
    id: 'booking_time',
    Cell: ({...props}) => (
      <td>
        <div className='px-5'>{moment(props.row.original.booking_date).format('HH:mm')}</div>
      </td>
    ),
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Jenis Room</div>
      </th>
    ),
    id: 'room_type',
    Cell: ({...props}) => (
      <td>
        <div className='px-5'>{props.row.original.room_type}</div>
      </td>
    ),
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Treatment</div>
      </th>
    ),
    id: 'treatment',
    Cell: ({...props}) => (
      <td>
        <div className='px-5'>{props.row.original.treatment?.map((tr) => tr.name).join(', ')}</div>
      </td>
    ),
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Status</div>
      </th>
    ),
    id: 'status',
    Cell: ({...props}) => {
      const status = props.row.original.status
      let statusBadge
      switch (status) {
        case 'unassign':
          statusBadge = <span className='badge badge-danger'>Unassign Order</span>
          break
        case 'assigned':
          statusBadge = <span className='badge badge-secondary'>Unassign Order</span>
          break
        default:
          statusBadge = <span className='badge badge-warning'>Order Perlu Konfirmasi</span>
          break
      }
      return <td>{statusBadge}</td>
    },
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Aksi</div>
      </th>
    ),
    id: 'action',
    Cell: ({...props}) => {
      return <OrderActionsCell data={props.row.original} />
    },
  },
]

export {orderListColumns}
