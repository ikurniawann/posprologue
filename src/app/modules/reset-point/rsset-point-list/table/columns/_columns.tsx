// @ts-nocheck
import { Column } from 'react-table'
import { ResetPointActionsCell } from './ResetPointActionsCell'
import { ResetPointCustomHeader } from './ResetPointCustomHeader'
import { ResetPointImageCell } from './ResetPointImageCell'
import { ResetPoint } from '../../../core/_models'
import moment from 'moment'
import { IndexCell } from './IndexCell'
import { FormattedNumber, IntlProvider } from 'react-intl'

const membershipLevelColumns: ReadonlyArray<Column<ResetPoint>> = [
  {
    Header: (props) => <ResetPointCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  {
    Header: (props) => <ResetPointCustomHeader tableProps={props} title='Reset Date' className='min-w-50px' />,
    id: 'reset_point_date',
    Cell: ({ ...props }) => <label>{props.data[props.row.index].reset_date ? moment(props.data[props.row.index].reset_date).format('yyyy-MM-DD HH:mm') : '-'}</label>,
  },
  {
    Header: (props) => (
      <ResetPointCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({ ...props }) => <ResetPointActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { membershipLevelColumns }

