// @ts-nocheck
import { Column } from 'react-table'
import { RedeemPointHistoryCustomHeader } from './RedeemPointHistoryCustomHeader'
import { RedeemPointHistory } from '../../../core/_models'

const redeemPointHistoryColumns: ReadonlyArray<Column<RedeemPointHistory>> = [
  {
    Header: (props) => <RedeemPointHistoryCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => <RedeemPointHistoryCustomHeader tableProps={props} title='Date' className='min-w-150px' />,
    id: 'date',
    Cell: ({...props}) => <label>{'01 January 2024 - 31 December 2024'}</label>,
  },
  {
    Header: (props) => <RedeemPointHistoryCustomHeader tableProps={props} title='Membership Name' className='min-w-125px' />,
    id: 'membership_name',
    Cell: ({...props}) => <label>{'Jhon Doe'}</label>,
  },
  {
    Header: (props) => <RedeemPointHistoryCustomHeader tableProps={props} title='Type' className='min-w-125px' />,
    id: 'type',
    Cell: ({...props}) => <label className='text-success'>{'IN'}</label>,
  },
  {
    Header: (props) => <RedeemPointHistoryCustomHeader tableProps={props} title='Point Balance (Before)' className='min-w-150px' />,
    id: 'point_balance_before',
    Cell: ({...props}) => <label>{'100'}</label>,
  },
  {
    Header: (props) => <RedeemPointHistoryCustomHeader tableProps={props} title='Point Amount (Usage)' className='min-w-50px' />,
    id: 'point_amount_usage',
    Cell: ({...props}) => <label>{'50'}</label>,
  },
  {
    Header: (props) => <RedeemPointHistoryCustomHeader tableProps={props} title='Point Balance (After)' className='min-w-50px' />,
    id: 'point_balance_after',
    Cell: ({...props}) => <label>{'50'}</label>,
  },
  {
    Header: (props) => <RedeemPointHistoryCustomHeader tableProps={props} title='References' className='min-w-50px' />,
    id: 'references',
    Cell: ({...props}) => <label>{'Order-001'}</label>,
  },
]

export { redeemPointHistoryColumns }

