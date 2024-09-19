// @ts-nocheck
import {Column} from 'react-table'
import {ApprovalConfigurationActionsCell} from './ApprovalConfigurationActionsCell'
import {ApprovalConfigurationCustomHeader} from './ApprovalConfigurationCustomHeader'
import {ApprovalConfiguration} from '../../../core/_models'
import {IndexCell} from './IndexCell'

const approvalConfigurationColumns: ReadonlyArray<Column<ApprovalConfiguration>> = [
  {
    Header: (props) => (
      <ApprovalConfigurationCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  // {
  //   Header: (props) => <ApprovalConfigurationCustomHeader tableProps={props} title='Configuration Name' className='min-w-125px' />,
  //   accessor: 'configuration_name',
  // },
  {
    Header: (props) => (
      <ApprovalConfigurationCustomHeader
        tableProps={props}
        title='Transaction Type'
        className='min-w-125px'
      />
    ),
    accessor: 'activity_type',
  },
  {
    Header: (props) => (
      <ApprovalConfigurationCustomHeader
        tableProps={props}
        title='Sequence'
        className='min-w-125px'
      />
    ),
    id: 'sequence',
    Cell: ({...props}) => (
      <label>{props.data[props.row.index]?.is_sequential ? 'Yes' : 'No'}</label>
    ),
  },
  {
    Header: (props) => (
      <ApprovalConfigurationCustomHeader
        tableProps={props}
        title='Person in Charge For Approval'
        className='min-w-125px'
      />
    ),
    id: 'approval',
    Cell: (props) => {
      return (
        <label className='d-flex flex-column'>
          {props.data[props.row.index].approval_users?.map((x) => (
            <span>
              <b>{x?.approval_user_id?.outlet_name}</b> - {x?.approval_user_id?.full_name}
            </span>
          ))}
        </label>
      )
    },
  },
  {
    Header: (props) => (
      <ApprovalConfigurationCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <ApprovalConfigurationActionsCell id={props.data[props.row.index].id} />,
  },
]

export {approvalConfigurationColumns}
