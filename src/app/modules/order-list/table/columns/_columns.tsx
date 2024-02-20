import moment from 'moment'
import {Column} from 'react-table'
import {BookingOrder} from '../../core/_models'
import {OrderActionsCell} from './OrderActionsCell'
import {OrderCustomHeader} from './OrderCustomHeader'

const orderListColumns: ReadonlyArray<Column<BookingOrder>> = [
  {
    Header: (props) => <OrderCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Book Number</div>
      </th>
    ),
    id: 'book_order_number',
    Cell: ({...props}) => (
      <div className='d-flex flex-column min-w-150px'>
        <span className='fw-bold'>{props.row.original.book_order_number}</span>
        <span className='text-muted'>{props.row.original.outlet?.name}</span>
      </div>
    ),
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Tanggal Treatment</div>
      </th>
    ),
    id: 'booking_date',
    Cell: ({...props}) => (
      <div className='px-5'>{moment(props.row.original.booking_date).format('DD MMMM yyyy')}</div>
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
      <div className='px-5'>{moment(props.row.original.booking_date).format('HH:mm')}</div>
    ),
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Jenis Room</div>
      </th>
    ),
    id: 'room_type',
    Cell: ({...props}) => <div className='px-5'>{props.row.original.type_facility}</div>,
  },
  {
    Header: (props) => (
      <th {...props.column.getHeaderProps} className='px-5'>
        <div>Status</div>
      </th>
    ),
    id: 'status',
    Cell: ({...props}) => {
      const status = props.row.original.status_booking?.toLowerCase()
      let statusBadge
      switch (status) {
        case 'unassign':
          statusBadge = <span className='badge badge-danger'>Unassign Order</span>
          break
        case 'order expired':
          statusBadge = <span className='badge badge-danger'>Order Expired</span>
          break
        case 'assigned':
          statusBadge = <span className='badge badge-secondary'>Assigned</span>
          break
        case 'complete':
          statusBadge = <span className='badge badge-success'>Complete</span>
          break
        case 'canceled':
          statusBadge = <span className='badge badge-secondary'>Canceled</span>
          break
        case 'in treatment':
          statusBadge = <span className='badge badge-warning'>In Treatment</span>
          break
        default:
          statusBadge = <span className='badge badge-warning'>Order Perlu Konfirmasi</span>
          break
      }
      return statusBadge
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
