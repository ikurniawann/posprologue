// @ts-nocheck
import { Column } from 'react-table'
import { ApprovalConfigurationActionsCell } from './ApprovalConfigurationActionsCell'
import { ApprovalConfigurationCustomHeader } from './ApprovalConfigurationCustomHeader'
import { ApprovalConfiguration } from '../../../core/_models'
import { IndexCell } from './IndexCell'

const approvalConfigurationColumns: ReadonlyArray<Column<ApprovalConfiguration>> = [
  {
    Header: (props) => <ApprovalConfigurationCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  // {
  //   Header: (props) => <ApprovalConfigurationCustomHeader tableProps={props} title='Configuration Name' className='min-w-125px' />,
  //   accessor: 'configuration_name',
  // },
  {
    Header: (props) => <ApprovalConfigurationCustomHeader tableProps={props} title='Transaction Type' className='min-w-125px' />,
    accessor: 'activity_type',
  },
  // {
  //   Header: (props) => <ApprovalConfigurationCustomHeader tableProps={props} title='Total' className='min-w-125px' />,
  //   accessor: 'total',
  // },
  {
    Header: (props) => <ApprovalConfigurationCustomHeader tableProps={props} title='Created By' className='min-w-125px' />,
    id: 'created_by',
    Cell: (props) => <label>{props.data[props.row.index]?.created_by?.full_name ?? ''}</label>,
  },
  {
    Header: (props) => <ApprovalConfigurationCustomHeader tableProps={props} title='Person in Charge For Approval' className='min-w-125px' />,
    id: 'approval',
    Cell: (props) => <label>{props.data[props.row.index].approval_users[0]?.approval_user_id?.full_name}</label>,
  },
  {
    Header: (props) => (
      <ApprovalConfigurationCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ApprovalConfigurationActionsCell id={props.data[props.row.index].id} />,
  },
]

export { approvalConfigurationColumns }

