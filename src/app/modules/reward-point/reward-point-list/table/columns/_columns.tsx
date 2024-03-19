// @ts-nocheck
import { Column } from 'react-table'
import { RewardPointActionsCell } from './RewardPointActionsCell'
import { RewardPointStatusCell } from './RewardPointStatusCell'
import { RewardPointCustomHeader } from './RewardPointCustomHeader'
import { RewardPoint } from '../../../core/_models'
import moment from 'moment'

const rewardPointColumns: ReadonlyArray<Column<RewardPoint>> = [
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Type Rule' className='min-w-150px' />,
    accessor: 'type_rule',
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Code Rule' className='min-w-125px' />,
    accessor: 'code_rule',
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Name' className='min-w-150px' />,
    accessor: 'name',
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Type' className='min-w-50px' />,
    id: 'type',
    accessor: 'type_rule',
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Transaction Point' className='min-w-50px' />,
    id: 'transaction_point',
    accessor: 'reward_transaction_point',
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Member Point' className='min-w-50px' />,
    id: 'member_point',
    accessor: 'reward_member_point',
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Rule From' className='min-w-50px' />,
    id: 'rule_from',
    Cell: ({ ...props }) => <label>{props.data[props.row.index].rule_start_date ? moment(props.data[props.row.index].rule_start_date).format('yyyy-MM-DD HH:mm') : '-'}</label>,
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Rule To' className='min-w-50px' />,
    id: 'rule_to',
    Cell: ({ ...props }) => <label>{props.data[props.row.index].rule_end_date ? moment(props.data[props.row.index].rule_end_date).format('yyyy-MM-DD HH:mm') : '-'}</label>,
  },
  {
    Header: (props) => <RewardPointCustomHeader tableProps={props} title='Status' className='min-w-50px' />,
    id: 'status',
    Cell: ({...props}) => <RewardPointStatusCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RewardPointCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ), 
    id: 'actions',
    Cell: ({...props}) => <RewardPointActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { rewardPointColumns }

