// @ts-nocheck
import { Column } from 'react-table'
import { RedeemPointActionsCell } from './RedeemPointActionsCell'
import { RedeemPointCustomHeader } from './RedeemPointCustomHeader'
import { RedeemPointImageCell } from './RedeemPointImageCell'
import { RedeemPoint } from '../../../core/_models'

const redeemPointColumns: ReadonlyArray<Column<RedeemPoint>> = [
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Outlet' className='min-w-150px' />,
    accessor: 'full_name',
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Rule Name' className='min-w-125px' />,
    id: 'target_transaksi',
    Cell: ({...props}) => <label>{'100.000'}</label>,
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Code' className='min-w-150px' />,
    id: 'target_qty',
    Cell: ({...props}) => <label>{'10.000'}</label>,
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Created At' className='min-w-50px' />,
    id: 'created_at',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Created By' className='min-w-50px' />,
    id: 'created_by',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Updated At' className='min-w-50px' />,
    id: 'updated_at',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Updated By' className='min-w-50px' />,
    id: 'updated_by',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <RedeemPointCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <RedeemPointActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { redeemPointColumns }

