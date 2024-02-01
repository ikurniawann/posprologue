// @ts-nocheck
import { Column } from 'react-table'
import { MembershipLevelActionsCell } from './MembershipLevelActionsCell'
import { MembershipLevelCustomHeader } from './MembershipLevelCustomHeader'
import { MembershipLevelImageCell } from './MembershipLevelImageCell'
import { MembershipLevel } from '../../../core/_models'

const membershipLevelColumns: ReadonlyArray<Column<MembershipLevel>> = [
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => (
      <MembershipLevelCustomHeader tableProps={props} title='Image' className='min-w-125px' />
    ),
    id: 'url_image',
    Cell: ({...props}) => (
      <MembershipLevelImageCell data={'https://upload.wikimedia.org/wikipedia/commons/d/d1/Image_not_available.png'} />
    ),
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Name' className='min-w-150px' />,
    accessor: 'full_name',
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Target Transaksi' className='min-w-125px' />,
    id: 'target_transaksi',
    Cell: ({...props}) => <label>{'100.000'}</label>,
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Target Quantity' className='min-w-150px' />,
    id: 'target_qty',
    Cell: ({...props}) => <label>{'10.000'}</label>,
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Created At' className='min-w-50px' />,
    id: 'created_at',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Created By' className='min-w-50px' />,
    id: 'created_by',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Updated At' className='min-w-50px' />,
    id: 'updated_at',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Updated By' className='min-w-50px' />,
    id: 'updated_by',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <MembershipLevelCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <MembershipLevelActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { membershipLevelColumns }

