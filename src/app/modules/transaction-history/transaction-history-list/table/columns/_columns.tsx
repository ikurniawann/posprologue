// @ts-nocheck
import {Column} from 'react-table'
import {User} from '../../core/_models'
import {ClosedShiftCell} from './ClosedShiftCell'
import {CustomerCell} from './CustomerCell'
import {EmployeeCell} from './EmployeeCell'
import {FacilityCell} from './FacilityCell'
import {GrandTotalCell} from './GrandTotalCell'
import {IdTransactionCell} from './IdTransactionCell'
import {PaymentCell} from './PaymentCell'
import {StatusCell} from './StatusCell'
import {RemarkCell} from './RemarkCell'
import {TherapistCell} from './TherapistCell'
import {UserActionsCell} from './TransactionHistoryActionsCell'
import {UserCustomHeader} from './TransactionHistoryCustomHeader'
import {OrderDateCell} from './TransactionHistoryTwoStepsCell'
import {TypeCell} from './TypeCell'

const transactionHistoryColumns: ReadonlyArray<Column<User>> = [
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='ID Transaction' className='min-w-125px' />
    ),
    id: 'id_transaction',
    Cell: ({...props}) => <IdTransactionCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Employee' className='min-w-125px' />
    ),
    id: 'employee',
    Cell: ({...props}) => <EmployeeCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Order Date' className='min-w-125px' />
    ),
    id: 'order_date',
    Cell: ({...props}) => <OrderDateCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <UserCustomHeader tableProps={props} title='Type' className='min-w-125px' />,
    id: 'type',
    Cell: ({...props}) => <TypeCell data={props.data[props.row.index]} />,
  },
  // {
  //   Header: (props) => (
  //     <UserCustomHeader tableProps={props} title='Therapist' className='min-w-125px' />
  //   ),
  //   id: 'therapist',
  //   Cell: ({...props}) => <TherapistCell data={props.data[props.row.index]} />,
  // },
  // {
  //   Header: (props) => (
  //     <UserCustomHeader tableProps={props} title='Facility' className='min-w-125px' />
  //   ),
  //   id: 'facility',
  //   Cell: ({...props}) => <FacilityCell data={props.data[props.row.index]} />,
  // },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Customer' className='min-w-125px' />
    ),
    id: 'customer',
    Cell: ({...props}) => <CustomerCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Grand Total' className='min-w-125px' />
    ),
    id: 'grand_total',
    Cell: ({...props}) => <GrandTotalCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Payment Name' className='min-w-125px' />
    ),
    id: 'payment',
    Cell: ({...props}) => <PaymentCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Remarks' className='min-w-125px' />
    ),
    id: 'remarks',
    Cell: ({...props}) => <RemarkCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Status' className='min-w-125px' />
    ),
    id: 'status',
    Cell: ({...props}) => <StatusCell data={props.data[props.row.index]} />,
  },
  // {
  //   Header: (props) => (
  //     <UserCustomHeader tableProps={props} title='Status Closed Shift' className='min-w-125px' />
  //   ),
  //   id: 'closed_shift',
  //   Cell: ({...props}) => <ClosedShiftCell data={props.data[props.row.index]} />,
  // },
  {
    Header: (props) => (
      <UserCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <UserActionsCell id={props.data[props.row.index].guid} />,
  },
]

export {transactionHistoryColumns}
